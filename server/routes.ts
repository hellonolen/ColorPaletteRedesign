import { router, protectedProcedure, publicProcedure } from "./trpc";
import { z } from "zod";
import { themes, themeVersions, userApiKeys, promptTemplates } from "@db/schema";
import { eq, desc } from "drizzle-orm";
import Anthropic from "@anthropic-ai/sdk";
import OpenAI from "openai";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { storagePut } from "./storage";
import JSZip from "jszip";

export const appRouter = router({
  // API Key Management
  saveApiKey: protectedProcedure
    .input(z.object({
      provider: z.enum(["anthropic", "openai", "google"]),
      apiKey: z.string(),
    }))
    .mutation(async ({ ctx, input }: { ctx: any; input: any }) => {
      const existing = await ctx.db.query.userApiKeys.findFirst({
        where: (keys, { and, eq }) => and(
          eq(keys.userId, ctx.user.id),
          eq(keys.provider, input.provider)
        ),
      });

      if (existing) {
        await ctx.db.update(userApiKeys)
          .set({ apiKey: input.apiKey })
          .where(eq(userApiKeys.id, existing.id));
      } else {
        await ctx.db.insert(userApiKeys).values({
          userId: ctx.user.id,
          provider: input.provider,
          apiKey: input.apiKey,
        });
      }

      return { success: true };
    }),

  getApiKeys: protectedProcedure
    .query(async ({ ctx }: { ctx: any }) => {
      const keys = await ctx.db.query.userApiKeys.findMany({
        where: eq(userApiKeys.userId, ctx.user.id),
      });
      return keys.map((k: any) => ({ provider: k.provider, hasKey: true }));
    }),

  // Screenshot Analysis
  analyzeScreenshot: protectedProcedure
    .input(z.object({
      imageData: z.string(), // base64
      provider: z.enum(["anthropic", "openai", "google"]),
    }))
    .mutation(async ({ ctx, input }: { ctx: any; input: any }) => {
      const apiKey = await ctx.db.query.userApiKeys.findFirst({
        where: (keys, { and, eq }) => and(
          eq(keys.userId, ctx.user.id),
          eq(keys.provider, input.provider)
        ),
      });

      if (!apiKey) {
        throw new Error(`No API key found for ${input.provider}`);
      }

      let analysis = "";

      if (input.provider === "anthropic") {
        const anthropic = new Anthropic({ apiKey: apiKey.apiKey });
        const response = await anthropic.messages.create({
          model: "claude-3-5-sonnet-20241022",
          max_tokens: 1024,
          messages: [{
            role: "user",
            content: [{
              type: "image",
              source: {
                type: "base64",
                media_type: "image/png",
                data: input.imageData.split(",")[1],
              },
            }, {
              type: "text",
              text: "Analyze this app screenshot. Identify: 1) Current design style 2) Which of these vibes would work best: Modern SaaS, Luxury Wellness, Clean Finance, Creator Studio, Calm Dashboard, Minimal Black, Bold Tech, Elegant Minimal, Nature Organic, Vibrant Creative, Corporate Trust, Soft Pastel. 3) Specific improvements needed. Be concise.",
            }],
          }],
        });
        analysis = response.content[0].type === "text" ? response.content[0].text : "";
      } else if (input.provider === "openai") {
        const openai = new OpenAI({ apiKey: apiKey.apiKey });
        const response = await openai.chat.completions.create({
          model: "gpt-4o",
          messages: [{
            role: "user",
            content: [{
              type: "image_url",
              image_url: { url: input.imageData },
            }, {
              type: "text",
              text: "Analyze this app screenshot. Identify: 1) Current design style 2) Which of these vibes would work best: Modern SaaS, Luxury Wellness, Clean Finance, Creator Studio, Calm Dashboard, Minimal Black, Bold Tech, Elegant Minimal, Nature Organic, Vibrant Creative, Corporate Trust, Soft Pastel. 3) Specific improvements needed. Be concise.",
            }],
          }],
        });
        analysis = response.choices[0]?.message?.content || "";
      } else if (input.provider === "google") {
        const genAI = new GoogleGenerativeAI(apiKey.apiKey);
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
        const result = await model.generateContent([
          "Analyze this app screenshot. Identify: 1) Current design style 2) Which of these vibes would work best: Modern SaaS, Luxury Wellness, Clean Finance, Creator Studio, Calm Dashboard, Minimal Black, Bold Tech, Elegant Minimal, Nature Organic, Vibrant Creative, Corporate Trust, Soft Pastel. 3) Specific improvements needed. Be concise.",
          {
            inlineData: {
              data: input.imageData.split(",")[1],
              mimeType: "image/png",
            },
          },
        ]);
        analysis = result.response.text();
      }

      return { analysis };
    }),

  // Smart Suggestions
  getSmartSuggestions: protectedProcedure
    .input(z.object({
      appPurpose: z.string(),
      provider: z.enum(["anthropic", "openai", "google"]),
    }))
    .mutation(async ({ ctx, input }: { ctx: any; input: any }) => {
      const apiKey = await ctx.db.query.userApiKeys.findFirst({
        where: (keys, { and, eq }) => and(
          eq(keys.userId, ctx.user.id),
          eq(keys.provider, input.provider)
        ),
      });

      if (!apiKey) {
        throw new Error(`No API key found for ${input.provider}`);
      }

      const prompt = `App purpose: "${input.appPurpose}". Recommend the top 3 vibes from this list and explain why: Modern SaaS, Luxury Wellness, Clean Finance, Creator Studio, Calm Dashboard, Minimal Black, Bold Tech, Elegant Minimal, Nature Organic, Vibrant Creative, Corporate Trust, Soft Pastel. Format as JSON array with {vibe, reason}.`;

      let suggestions = "";

      if (input.provider === "anthropic") {
        const anthropic = new Anthropic({ apiKey: apiKey.apiKey });
        const response = await anthropic.messages.create({
          model: "claude-3-5-sonnet-20241022",
          max_tokens: 512,
          messages: [{ role: "user", content: prompt }],
        });
        suggestions = response.content[0].type === "text" ? response.content[0].text : "";
      } else if (input.provider === "openai") {
        const openai = new OpenAI({ apiKey: apiKey.apiKey });
        const response = await openai.chat.completions.create({
          model: "gpt-4o-mini",
          messages: [{ role: "user", content: prompt }],
        });
        suggestions = response.choices[0]?.message?.content || "";
      } else if (input.provider === "google") {
        const genAI = new GoogleGenerativeAI(apiKey.apiKey);
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
        const result = await model.generateContent(prompt);
        suggestions = result.response.text();
      }

      return { suggestions };
    }),

  // Design Critique
  critiquePrompt: protectedProcedure
    .input(z.object({
      prompt: z.string(),
      provider: z.enum(["anthropic", "openai", "google"]),
    }))
    .mutation(async ({ ctx, input }: { ctx: any; input: any }) => {
      const apiKey = await ctx.db.query.userApiKeys.findFirst({
        where: (keys, { and, eq }) => and(
          eq(keys.userId, ctx.user.id),
          eq(keys.provider, input.provider)
        ),
      });

      if (!apiKey) {
        throw new Error(`No API key found for ${input.provider}`);
      }

      const critiquePrompt = `Review this design prompt for issues:\n\n${input.prompt}\n\nCheck for: 1) Color contrast problems 2) Too many colors 3) Spacing inconsistencies 4) Typography issues 5) Accessibility concerns. Be specific and concise.`;

      let critique = "";

      if (input.provider === "anthropic") {
        const anthropic = new Anthropic({ apiKey: apiKey.apiKey });
        const response = await anthropic.messages.create({
          model: "claude-3-5-sonnet-20241022",
          max_tokens: 512,
          messages: [{ role: "user", content: critiquePrompt }],
        });
        critique = response.content[0].type === "text" ? response.content[0].text : "";
      } else if (input.provider === "openai") {
        const openai = new OpenAI({ apiKey: apiKey.apiKey });
        const response = await openai.chat.completions.create({
          model: "gpt-4o-mini",
          messages: [{ role: "user", content: critiquePrompt }],
        });
        critique = response.choices[0]?.message?.content || "";
      } else if (input.provider === "google") {
        const genAI = new GoogleGenerativeAI(apiKey.apiKey);
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
        const result = await model.generateContent(critiquePrompt);
        critique = result.response.text();
      }

      return { critique };
    }),

  // Generate Variations
  generateVariations: protectedProcedure
    .input(z.object({
      vibe: z.string(),
      colors: z.object({
        primary: z.string(),
        accent: z.string(),
        text: z.string(),
      }),
    }))
    .mutation(async ({ input }: { input: any }) => {
      // Generate 3 variations: subtle, standard, bold
      const variations = [
        {
          name: "Subtle",
          colors: {
            primary: adjustColorSaturation(input.colors.primary, -20),
            accent: adjustColorSaturation(input.colors.accent, -15),
            text: input.colors.text,
          },
        },
        {
          name: "Standard",
          colors: input.colors,
        },
        {
          name: "Bold",
          colors: {
            primary: adjustColorSaturation(input.colors.primary, 20),
            accent: adjustColorSaturation(input.colors.accent, 15),
            text: input.colors.text,
          },
        },
      ];

      return { variations };
    }),

  // Brand Color Extraction
  extractBrandColors: protectedProcedure
    .input(z.object({
      logoData: z.string(), // base64
      provider: z.enum(["anthropic", "openai", "google"]),
    }))
    .mutation(async ({ ctx, input }: { ctx: any; input: any }) => {
      const apiKey = await ctx.db.query.userApiKeys.findFirst({
        where: (keys, { and, eq }) => and(
          eq(keys.userId, ctx.user.id),
          eq(keys.provider, input.provider)
        ),
      });

      if (!apiKey) {
        throw new Error(`No API key found for ${input.provider}`);
      }

      let colors = "";

      if (input.provider === "anthropic") {
        const anthropic = new Anthropic({ apiKey: apiKey.apiKey });
        const response = await anthropic.messages.create({
          model: "claude-3-5-sonnet-20241022",
          max_tokens: 256,
          messages: [{
            role: "user",
            content: [{
              type: "image",
              source: {
                type: "base64",
                media_type: "image/png",
                data: input.logoData.split(",")[1],
              },
            }, {
              type: "text",
              text: "Extract the primary brand colors from this logo. Return as JSON: {primary: '#hex', secondary: '#hex', accent: '#hex'}",
            }],
          }],
        });
        colors = response.content[0].type === "text" ? response.content[0].text : "";
      } else if (input.provider === "openai") {
        const openai = new OpenAI({ apiKey: apiKey.apiKey });
        const response = await openai.chat.completions.create({
          model: "gpt-4o",
          messages: [{
            role: "user",
            content: [{
              type: "image_url",
              image_url: { url: input.logoData },
            }, {
              type: "text",
              text: "Extract the primary brand colors from this logo. Return as JSON: {primary: '#hex', secondary: '#hex', accent: '#hex'}",
            }],
          }],
        });
        colors = response.choices[0]?.message?.content || "";
      } else if (input.provider === "google") {
        const genAI = new GoogleGenerativeAI(apiKey.apiKey);
        const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
        const result = await model.generateContent([
          "Extract the primary brand colors from this logo. Return as JSON: {primary: '#hex', secondary: '#hex', accent: '#hex'}",
          {
            inlineData: {
              data: input.logoData.split(",")[1],
              mimeType: "image/png",
            },
          },
        ]);
        colors = result.response.text();
      }

      return { colors };
    }),

  // Theme Management
  saveTheme: protectedProcedure
    .input(z.object({
      name: z.string(),
      vibe: z.string(),
      colors: z.object({
        primary: z.string(),
        accent: z.string(),
        text: z.string(),
      }),
      prompt: z.string(),
      screenshot: z.string().optional(),
    }))
    .mutation(async ({ ctx, input }: { ctx: any; input: any }) => {
      const [theme] = await ctx.db.insert(themes).values({
        userId: ctx.user.id,
        name: input.name,
        vibe: input.vibe,
        colors: JSON.stringify(input.colors),
        prompt: input.prompt,
        screenshot: input.screenshot,
      }).returning();

      await ctx.db.insert(themeVersions).values({
        themeId: theme.id,
        versionNumber: 1,
        colors: JSON.stringify(input.colors),
        prompt: input.prompt,
      });

      return { theme };
    }),

  getThemes: protectedProcedure
    .query(async ({ ctx }: { ctx: any }) => {
      const userThemes = await ctx.db.query.themes.findMany({
        where: eq(themes.userId, ctx.user.id),
        orderBy: [desc(themes.createdAt)],
      });
      return userThemes.map((t: any) => ({
        ...t,
        colors: JSON.parse(t.colors),
      }));
    }),

  getThemeVersions: protectedProcedure
    .input(z.object({ themeId: z.number() }))
    .query(async ({ ctx, input }: { ctx: any; input: any }) => {
      const versions = await ctx.db.query.themeVersions.findMany({
        where: eq(themeVersions.themeId, input.themeId),
        orderBy: [desc(themeVersions.versionNumber)],
      });
      return versions.map((v: any) => ({
        ...v,
        colors: JSON.parse(v.colors),
        generatedCode: v.generatedCode ? JSON.parse(v.generatedCode) : null,
      }));
    }),

  // Code Generation
  generateCode: protectedProcedure
    .input(z.object({
      vibe: z.string(),
      colors: z.object({
        primary: z.string(),
        accent: z.string(),
        text: z.string(),
      }),
      format: z.enum(["tailwind", "css", "css-in-js", "styled-components"]),
    }))
    .mutation(async ({ input }: { input: any }) => {
      const code = generateCodeForFormat(input.format, input.vibe, input.colors);
      return { code };
    }),

  // Download Package
  generateDownloadPackage: protectedProcedure
    .input(z.object({
      vibe: z.string(),
      colors: z.object({
        primary: z.string(),
        accent: z.string(),
        text: z.string(),
      }),
    }))
    .mutation(async ({ input }: { input: any }) => {
      const zip = new JSZip();

      // Tailwind config
      zip.file("tailwind.config.js", generateTailwindConfig(input.colors));

      // CSS variables
      zip.file("theme.css", generateCSSVariables(input.colors));

      // JSON tokens
      zip.file("design-tokens.json", JSON.stringify({
        colors: input.colors,
        vibe: input.vibe,
      }, null, 2));

      // README
      zip.file("README.md", generateReadme(input.vibe));

      const zipData = await zip.generateAsync({ type: "base64" });
      return { zipData };
    }),

  // Prompt Templates
  getPromptTemplates: publicProcedure
    .query(async ({ ctx }: { ctx: any }) => {
      return await ctx.db.query.promptTemplates.findMany({
        where: eq(promptTemplates.isPublic, true),
      });
    }),
});

// Helper functions
function adjustColorSaturation(hex: string, percent: number): string {
  // Simple saturation adjustment (placeholder)
  return hex;
}

function generateCodeForFormat(format: string, vibe: string, colors: any): string {
  if (format === "tailwind") {
    return `module.exports = {
  theme: {
    extend: {
      colors: {
        primary: '${colors.primary}',
        accent: '${colors.accent}',
        text: '${colors.text}',
      }
    }
  }
}`;
  }
  return `/* ${format} code for ${vibe} */`;
}

function generateTailwindConfig(colors: any): string {
  return `module.exports = {
  theme: {
    extend: {
      colors: {
        primary: '${colors.primary}',
        accent: '${colors.accent}',
        text: '${colors.text}',
      }
    }
  }
}`;
}

function generateCSSVariables(colors: any): string {
  return `:root {
  --color-primary: ${colors.primary};
  --color-accent: ${colors.accent};
  --color-text: ${colors.text};
}`;
}

function generateReadme(vibe: string): string {
  return `# ${vibe} Theme

Generated by Theme Refactor Studio.

## Installation

1. Copy \`tailwind.config.js\` to your project root
2. Import \`theme.css\` in your main CSS file
3. Use the design tokens from \`design-tokens.json\`

## Usage

Apply the theme classes in your components.
`;
}

export type AppRouter = typeof appRouter;
