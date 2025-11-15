import React, { useState, useEffect, useRef } from "react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import { trpc } from "@/lib/trpc";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

const Home: React.FC = () => {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [currentActivityIndex, setCurrentActivityIndex] = useState(0);
  const [selectedVibe, setSelectedVibe] = useState("Modern SaaS");
  const [prompt, setPrompt] = useState("");
  const [showApiKeyModal, setShowApiKeyModal] = useState(false);
  const [showAnalysisModal, setShowAnalysisModal] = useState(false);
  const [showTemplatesModal, setShowTemplatesModal] = useState(false);
  const [showSavedThemesModal, setShowSavedThemesModal] = useState(false);
  const [apiKeys, setApiKeys] = useState({
    anthropic: "",
    openai: "",
    google: "",
  });
  const [selectedProvider, setSelectedProvider] = useState<"anthropic" | "openai" | "google">("anthropic");
  const [uploadedScreenshot, setUploadedScreenshot] = useState<string | null>(null);
  const [analysis, setAnalysis] = useState("");
  const [codeFormat, setCodeFormat] = useState<"tailwind" | "css" | "css-in-js" | "styled-components">("tailwind");
  const [themeName, setThemeName] = useState("");

  const fileInputRef = useRef<HTMLInputElement>(null);

  const activities = [
    "Sarah transformed her SaaS dashboard 2 minutes ago",
    "Mike generated a Clean Finance theme just now",
    "Alex applied a Modern SaaS look 5 minutes ago",
    "Jordan created a Creator Studio theme 3 minutes ago",
    "Taylor refreshed their app's design 1 minute ago",
    "Casey downloaded theme files 4 minutes ago",
  ];

  const vibeDetails = {
    "Modern SaaS": {
      colors: { primary: "#5B6FD8", accent: "#F8F9FA", text: "#1F2937" },
      formula: "Monochromatic blue + neutrals",
      description: "Clean, professional, tech-forward with desaturated blue and generous white space"
    },
    "Luxury Wellness": {
      colors: { primary: "#7C3AED", accent: "#EC4899", text: "#1F2937" },
      formula: "Analogous purple/pink + neutral",
      description: "Sophisticated, premium, creative with purple tones and refined spacing"
    },
    "Clean Finance": {
      colors: { primary: "#1E40AF", accent: "#F8FAFC", text: "#111827" },
      formula: "Monochromatic navy + neutrals",
      description: "Trustworthy, stable, data-focused with deep blues and structured layouts"
    },
    "Creator Studio": {
      colors: { primary: "#8B5CF6", accent: "#EC4899", text: "#1F2937" },
      formula: "Analogous purple/pink",
      description: "Bold, creative, expressive with vibrant purple tones"
    },
    "Calm Dashboard": {
      colors: { primary: "#0EA5E9", accent: "#F1F5F9", text: "#0F172A" },
      formula: "Monochromatic cyan + neutrals",
      description: "Serene, organized, clarity-focused with soft blues and minimal visual noise"
    },
    "Minimal Black": {
      colors: { primary: "#2D3748", accent: "#E2E8F0", text: "#1A202C" },
      formula: "Achromatic + single accent",
      description: "Ultra-clean, modern, timeless with maximum contrast"
    },
    "Bold Tech": {
      colors: { primary: "#0066FF", accent: "#FF6B35", text: "#1A1A1A" },
      formula: "Complementary blue/orange",
      description: "High-energy, modern, attention-grabbing with bold complementary contrast"
    },
    "Elegant Minimal": {
      colors: { primary: "#2D3748", accent: "#E2E8F0", text: "#1A202C" },
      formula: "Monochromatic gray + accent",
      description: "Sophisticated, understated, timeless with refined neutral palette"
    },
    "Nature Organic": {
      colors: { primary: "#2F855A", accent: "#68D391", text: "#1C4532" },
      formula: "Analogous greens",
      description: "Fresh, natural, calming with harmonious green tones"
    },
    "Vibrant Creative": {
      colors: { primary: "#6366F1", accent: "#10B981", text: "#1F2937" },
      formula: "Complementary indigo/emerald",
      description: "Energetic, playful, dynamic with balanced complementary harmony"
    },
    "Corporate Trust": {
      colors: { primary: "#1E3A8A", accent: "#DBEAFE", text: "#0F172A" },
      formula: "Monochromatic blue + cool neutrals",
      description: "Authoritative, reliable, professional with traditional corporate blues"
    },
    "Soft Pastel": {
      colors: { primary: "#A78BFA", accent: "#C4B5FD", text: "#4C1D95" },
      formula: "Analogous pastels",
      description: "Gentle, approachable, friendly with soft harmonious pastels"
    }
  };

  const saveApiKeyMutation = trpc.saveApiKey.useMutation();
  const analyzeScreenshotMutation = trpc.analyzeScreenshot.useMutation();
  const generateCodeMutation = trpc.generateCode.useMutation();
  const generateDownloadMutation = trpc.generateDownloadPackage.useMutation();
  const saveThemeMutation = trpc.saveTheme.useMutation();
  const { data: savedThemes } = trpc.getThemes.useQuery();
  const { data: promptTemplates } = trpc.getPromptTemplates.useQuery();

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentActivityIndex((prev) => (prev + 1) % activities.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const details = vibeDetails[selectedVibe as keyof typeof vibeDetails];
    const generatedPrompt = `You are a front-end design expert. Transform my existing web application to use the "${selectedVibe}" visual theme following strict design principles.

**Theme Overview:**
${details.description}

**Color Palette (${details.formula}):**
- Primary: ${details.colors.primary}
- Accent: ${details.colors.accent}
- Text: ${details.colors.text}

**Design System Requirements:**

1. **Spacing & Layout Discipline:**
   - Fixed spacing scale: 4px, 8px, 12px, 16px, 24px, 32px, 48px, 64px
   - Never use random padding or eyeballed spacing
   - Component padding: 16-24px
   - Section gaps: 32-48px
   - Inline spacing: 8-12px

2. **Typography Hierarchy:**
   - Font families: 1-2 maximum
   - Size scale: 12px, 14px, 16px, 20px, 24px, 32px, 48px
   - Body text: 14-16px with line-height 1.5
   - Headings: 24-32px with line-height 1.2
   - Font weights: 400 (body), 500 (labels), 600-700 (headings)

3. **Color Hierarchy:**
   - Use primary color for main actions and key UI elements
   - Use accent color for secondary actions and success states
   - Use neutrals for backgrounds and text
   - Avoid excessive gradients
   - Maintain WCAG AA contrast minimum

4. **Component System:**
   - Border radius: 8px, 12px (not larger)
   - Shadows: subtle only (sm for cards, md for dropdowns)
   - Buttons: 8-12px radius, clear hover states
   - Cards: minimal borders, restrained shadows

Apply these principles consistently across all components.`;
    setPrompt(generatedPrompt);
  }, [selectedVibe]);

  const handleMouseDown = () => setIsDragging(true);
  const handleMouseUp = () => setIsDragging(false);
  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = (x / rect.width) * 100;
    setSliderPosition(Math.max(0, Math.min(100, percentage)));
  };

  const handleCopyPrompt = () => {
    navigator.clipboard.writeText(prompt);
    toast.success("Prompt copied to clipboard!");
  };

  const handleSaveApiKey = async (provider: "anthropic" | "openai" | "google") => {
    try {
      await saveApiKeyMutation.mutateAsync({
        provider,
        apiKey: apiKeys[provider],
      });
      toast.success(`${provider} API key saved!`);
    } catch (error) {
      toast.error("Failed to save API key");
    }
  };

  const handleScreenshotUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        setUploadedScreenshot(event.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyzeScreenshot = async () => {
    if (!uploadedScreenshot) {
      toast.error("Please upload a screenshot first");
      return;
    }
    try {
      const result = await analyzeScreenshotMutation.mutateAsync({
        imageData: uploadedScreenshot,
        provider: selectedProvider,
      });
      setAnalysis(result.analysis);
      setShowAnalysisModal(true);
      toast.success("Analysis complete!");
    } catch (error) {
      toast.error("Failed to analyze screenshot. Check your API key.");
    }
  };

  const handleGenerateCode = async () => {
    try {
      const result = await generateCodeMutation.mutateAsync({
        vibe: selectedVibe,
        colors: vibeDetails[selectedVibe as keyof typeof vibeDetails].colors,
        format: codeFormat,
      });
      navigator.clipboard.writeText(result.code);
      toast.success(`${codeFormat} code copied to clipboard!`);
    } catch (error) {
      toast.error("Failed to generate code");
    }
  };

  const handleDownloadPackage = async () => {
    try {
      const result = await generateDownloadMutation.mutateAsync({
        vibe: selectedVibe,
        colors: vibeDetails[selectedVibe as keyof typeof vibeDetails].colors,
      });
      const link = document.createElement("a");
      link.href = `data:application/zip;base64,${result.zipData}`;
      link.download = `${selectedVibe.toLowerCase().replace(/\s+/g, "-")}-theme.zip`;
      link.click();
      toast.success("Theme package downloaded!");
    } catch (error) {
      toast.error("Failed to generate download package");
    }
  };

  const handleSaveTheme = async () => {
    if (!themeName) {
      toast.error("Please enter a theme name");
      return;
    }
    try {
      await saveThemeMutation.mutateAsync({
        name: themeName,
        vibe: selectedVibe,
        colors: vibeDetails[selectedVibe as keyof typeof vibeDetails].colors,
        prompt,
        screenshot: uploadedScreenshot || undefined,
      });
      toast.success("Theme saved!");
      setThemeName("");
    } catch (error) {
      toast.error("Failed to save theme");
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-[#F8F9FA] via-[#F0F2F5] to-[#E8EBF0]">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm px-5 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center text-white font-bold">T</div>
          <div>
            <h1 className="text-base font-bold text-foreground">Theme Refactor Studio</h1>
            <p className="text-xs text-muted-foreground">Transform your app's design without touching code</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={() => setShowApiKeyModal(true)}>
            API Keys
          </Button>
          <Button variant="outline" size="sm" onClick={() => setShowSavedThemesModal(true)}>
            Saved Themes
          </Button>
        </div>
      </header>

      {/* Social Proof Ticker */}
      <div className="border-b border-border bg-card/30 px-5 py-2">
        <div className="flex items-center gap-3 text-sm">
          <span className="flex items-center gap-1.5 text-emerald-600">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            <span className="font-medium">Live:</span>
          </span>
          <span 
            key={currentActivityIndex}
            className="text-foreground font-medium animate-in fade-in slide-in-from-bottom-2 duration-500"
          >
            {activities[currentActivityIndex]}
          </span>
        </div>
      </div>

      {/* Main Layout */}
      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        {/* Left Sidebar */}
        <aside className="w-full lg:max-w-md border-b lg:border-b-0 lg:border-r border-border bg-card/30 flex flex-col">
          <div className="px-5 py-4 border-b border-border">
            <h2 className="text-base font-bold text-foreground mb-1">Create a new theme</h2>
            <p className="text-sm text-muted-foreground">Built for non-designers. Three quick steps.</p>
          </div>

          <div className="flex-1 overflow-y-auto px-5 py-4 space-y-6">
            {/* Step 1 - URL or Screenshot */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-semibold text-foreground">1. Paste URL or Upload Screenshot</label>
                <span className="text-xs text-primary font-bold uppercase tracking-wide">Optional</span>
              </div>
              <input
                className="w-full text-sm rounded-lg border border-border bg-background px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all"
                placeholder="https://your-app.com"
              />
              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="flex-1"
                  onClick={() => fileInputRef.current?.click()}
                >
                  Upload Screenshot
                </Button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleScreenshotUpload}
                />
                {uploadedScreenshot && (
                  <Button 
                    variant="default" 
                    size="sm"
                    onClick={handleAnalyzeScreenshot}
                    disabled={analyzeScreenshotMutation.isPending}
                  >
                    Analyze
                  </Button>
                )}
              </div>
              <p className="text-xs text-muted-foreground">We analyze design only—your data stays private.</p>
            </div>

            {/* Step 2 - Choose Vibe */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className="text-sm font-semibold text-foreground">2. Choose the vibe</label>
                <Button 
                  variant="link" 
                  size="sm" 
                  className="h-auto p-0 text-xs"
                  onClick={() => setShowTemplatesModal(true)}
                >
                  Browse templates
                </Button>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {Object.keys(vibeDetails).map((vibe) => (
                  <button
                    key={vibe}
                    onClick={() => setSelectedVibe(vibe)}
                    className={`rounded-lg border px-2 py-2 text-left transition-all hover:scale-[1.01] ${
                      selectedVibe === vibe
                        ? "border-primary bg-primary/5 shadow-sm"
                        : "border-border bg-background hover:border-primary/50"
                    }`}
                  >
                    <div className="font-semibold text-foreground text-xs mb-0.5 leading-tight">{vibe}</div>
                    <div className="text-[10px] text-muted-foreground leading-tight">Design system</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3 - Focus Areas */}
            <div className="space-y-2">
              <label className="text-sm font-semibold text-foreground">3. Focus areas</label>
              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm text-foreground cursor-pointer">
                  <input type="checkbox" className="rounded" defaultChecked />
                  Keep layout, refresh visuals only
                </label>
                <label className="flex items-center gap-2 text-sm text-foreground cursor-pointer">
                  <input type="checkbox" className="rounded" defaultChecked />
                  Make cleaner and easier to read
                </label>
                <label className="flex items-center gap-2 text-sm text-foreground cursor-pointer">
                  <input type="checkbox" className="rounded" />
                  Add premium feel
                </label>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-2 pt-4 border-t border-border">
              <Button className="w-full" size="lg">
                Generate my new design
              </Button>
              <p className="text-xs text-center text-muted-foreground">Get a visual preview plus an editable prompt.</p>
            </div>
          </div>
        </aside>

        {/* Center - Preview */}
        <main className="flex-1 flex flex-col overflow-hidden">
          <div className="flex-1 flex flex-col lg:flex-row gap-3 p-3 overflow-auto">
            {/* Comparison Slider */}
            <section className="flex-1 flex flex-col min-h-[500px]">
              <div className="flex-1 rounded-xl border border-border bg-card shadow-sm overflow-hidden flex flex-col">
                <div className="px-4 py-3 border-b border-border bg-muted/10 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="text-sm font-semibold text-foreground">Interactive comparison</span>
                    <span className="text-xs text-muted-foreground">Drag slider to compare</span>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">Before</Button>
                    <Button variant="default" size="sm">After</Button>
                  </div>
                </div>

                <div 
                  className="flex-1 relative overflow-hidden"
                  onMouseDown={handleMouseDown}
                  onMouseUp={handleMouseUp}
                  onMouseMove={handleMouseMove}
                  onMouseLeave={handleMouseUp}
                >
                  {/* Before - Generic Corporate */}
                  <div className="absolute inset-0 bg-gradient-to-br from-gray-50 to-gray-100">
                    <div className="flex h-full">
                      <div className="w-48 border-r border-gray-300 bg-gray-200 p-4 flex flex-col">
                        <div className="mb-5">
                          <div className="w-8 h-8 rounded bg-gray-400 mb-4" />
                          <div className="text-[10px] uppercase text-gray-600 font-semibold mb-3">Menu</div>
                        </div>
                        <div className="space-y-2">
                          {["Dashboard", "Analytics", "Reports", "Settings"].map((item, i) => (
                            <div
                              key={item}
                              className={`px-3 py-2 text-sm ${
                                i === 0 ? "bg-gray-400 text-white" : "text-gray-700"
                              }`}
                            >
                              {item}
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="flex-1 p-6 space-y-4 overflow-auto">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="text-lg font-semibold text-gray-900">Dashboard Overview</div>
                            <div className="text-sm text-gray-500 mt-0.5">Last updated 2 hours ago</div>
                          </div>
                          <button className="px-3 py-1.5 bg-blue-600 text-white text-sm font-medium rounded">Export</button>
                        </div>

                        <div className="grid grid-cols-3 gap-3">
                          {[
                            { label: 'Total Users', value: '12,543', change: '+12%' },
                            { label: 'Revenue', value: '$45,231', change: '+8%' },
                            { label: 'Conversion', value: '3.24%', change: '-2%' }
                          ].map((stat, i) => (
                            <div key={i} className="bg-white border border-gray-200 rounded-lg p-3">
                              <div className="text-xs text-gray-500 mb-1">{stat.label}</div>
                              <div className="text-xl font-semibold text-gray-900 mb-0.5">{stat.value}</div>
                              <div className="text-xs text-gray-600">{stat.change}</div>
                            </div>
                          ))}
                        </div>

                        <div className="bg-white border border-gray-200 rounded-lg p-4">
                          <div className="text-sm font-medium text-gray-900 mb-3">Activity Chart</div>
                          <div className="h-24 bg-gray-100 rounded flex items-end justify-around p-3 gap-1.5">
                            {[40, 65, 45, 80, 55, 70, 60].map((height, i) => (
                              <div key={i} className="flex-1 bg-blue-400 rounded-t" style={{ height: `${height}%` }} />
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* After - Dynamic Theme Preview */}
                  <div 
                    className="absolute inset-0 transition-all duration-300"
                    style={{ 
                      clipPath: `inset(0 ${100 - sliderPosition}% 0 0)`,
                      background: `linear-gradient(135deg, ${vibeDetails[selectedVibe as keyof typeof vibeDetails].colors.accent} 0%, ${vibeDetails[selectedVibe as keyof typeof vibeDetails].colors.accent}dd 100%)`
                    }}
                  >
                    <div className="flex h-full">
                      <div className="w-48 border-r border-gray-200 bg-white/80 backdrop-blur-sm p-4 flex flex-col shadow-sm">
                        <div className="mb-5">
                          <div 
                            className="w-8 h-8 rounded-lg shadow-sm mb-4 transition-colors duration-300" 
                            style={{ backgroundColor: vibeDetails[selectedVibe as keyof typeof vibeDetails].colors.primary }}
                          />
                          <div className="text-[10px] uppercase tracking-[0.12em] text-gray-500 font-semibold mb-3">Navigation</div>
                        </div>
                        <div className="space-y-1.5">
                          {[
                            { name: "Dashboard", icon: "◆" },
                            { name: "Analytics", icon: "◇" },
                            { name: "Reports", icon: "○" },
                            { name: "Settings", icon: "△" }
                          ].map((item, i) => (
                            <div
                              key={item.name}
                              className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm transition-all duration-300"
                              style={i === 0 ? {
                                backgroundColor: vibeDetails[selectedVibe as keyof typeof vibeDetails].colors.primary,
                                color: 'white'
                              } : {
                                color: vibeDetails[selectedVibe as keyof typeof vibeDetails].colors.text + '99'
                              }}
                            >
                              <span className="text-sm">{item.icon}</span>
                              <span className="font-medium">{item.name}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="flex-1 p-6 space-y-5 overflow-auto">
                        <div className="flex items-center justify-between">
                          <div>
                            <div className="text-xs font-bold text-gray-500 uppercase tracking-[0.12em] mb-1">Analytics Dashboard</div>
                            <div 
                              className="text-2xl font-bold tracking-tight transition-colors duration-300"
                              style={{ color: vibeDetails[selectedVibe as keyof typeof vibeDetails].colors.text }}
                            >
                              Performance Overview
                            </div>
                            <div className="text-sm text-gray-500 mt-1">Updated moments ago</div>
                          </div>
                          <button 
                            className="px-4 py-2 text-white text-sm font-semibold rounded-lg shadow-sm hover:shadow-md transition-all duration-300"
                            style={{ backgroundColor: vibeDetails[selectedVibe as keyof typeof vibeDetails].colors.primary }}
                          >
                            Export Data
                          </button>
                        </div>

                        <div className="grid grid-cols-3 gap-4">
                          {[
                            { label: 'Total Users', value: '12,543', subtitle: '+12% vs last month', icon: '◆' },
                            { label: 'Revenue', value: '$45,231', subtitle: '+8% growth', icon: '◇' },
                            { label: 'Conversion', value: '3.24%', subtitle: 'Above target', icon: '○' }
                          ].map((stat, i) => (
                            <div key={i} className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl p-4 shadow-sm hover:shadow-md transition-all">
                              <div className="flex items-start justify-between mb-3">
                                <div className="text-xs uppercase tracking-[0.1em] text-gray-500 font-semibold">{stat.label}</div>
                                <span 
                                  className="text-lg transition-colors duration-300" 
                                  style={{ color: vibeDetails[selectedVibe as keyof typeof vibeDetails].colors.primary }}
                                >
                                  {stat.icon}
                                </span>
                              </div>
                              <div 
                                className="text-3xl font-bold mb-1 transition-colors duration-300"
                                style={{ color: vibeDetails[selectedVibe as keyof typeof vibeDetails].colors.text }}
                              >
                                {stat.value}
                              </div>
                              <div className="text-xs text-gray-500 font-medium">{stat.subtitle}</div>
                            </div>
                          ))}
                        </div>

                        <div className="bg-white/80 backdrop-blur-sm border border-gray-200 rounded-xl p-5 shadow-sm">
                          <div className="flex items-center justify-between mb-4">
                            <div>
                              <div 
                                className="text-sm font-bold transition-colors duration-300"
                                style={{ color: vibeDetails[selectedVibe as keyof typeof vibeDetails].colors.text }}
                              >
                                Weekly Activity
                              </div>
                              <div className="text-xs text-gray-500">Last 7 days performance</div>
                            </div>
                            <div className="flex gap-3 text-xs">
                              <div className="flex items-center gap-1.5">
                                <div 
                                  className="w-2.5 h-2.5 rounded-full transition-colors duration-300" 
                                  style={{ backgroundColor: vibeDetails[selectedVibe as keyof typeof vibeDetails].colors.primary }}
                                />
                                <span className="text-gray-500">Revenue</span>
                              </div>
                              <div className="flex items-center gap-1.5">
                                <div 
                                  className="w-2.5 h-2.5 rounded-full transition-colors duration-300" 
                                  style={{ backgroundColor: vibeDetails[selectedVibe as keyof typeof vibeDetails].colors.accent }}
                                />
                                <span className="text-gray-500">Users</span>
                              </div>
                            </div>
                          </div>
                          <div className="h-28 flex items-end justify-around gap-2">
                            {[
                              { h1: 45, h2: 30 },
                              { h1: 70, h2: 45 },
                              { h1: 55, h2: 60 },
                              { h1: 85, h2: 40 },
                              { h1: 65, h2: 55 },
                              { h1: 80, h2: 50 },
                              { h1: 75, h2: 65 }
                            ].map((bar, i) => (
                              <div key={i} className="flex-1 flex flex-col gap-1 items-center">
                                <div 
                                  className="w-full rounded-t-lg shadow-sm transition-colors duration-300" 
                                  style={{ 
                                    height: `${bar.h1}%`,
                                    backgroundColor: vibeDetails[selectedVibe as keyof typeof vibeDetails].colors.primary
                                  }} 
                                />
                                <div 
                                  className="w-full rounded-t-lg shadow-sm transition-colors duration-300" 
                                  style={{ 
                                    height: `${bar.h2}%`,
                                    backgroundColor: vibeDetails[selectedVibe as keyof typeof vibeDetails].colors.accent
                                  }} 
                                />
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Slider Handle */}
                  <div 
                    className="absolute top-0 bottom-0 w-1 bg-primary shadow-lg"
                    style={{ left: `${sliderPosition}%` }}
                  >
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-primary rounded-full shadow-lg flex items-center justify-center text-white font-bold border-2 border-background">
                      ⟷
                    </div>
                  </div>
                </div>

                <div className="px-4 py-2 bg-muted/10 border-t border-border text-center">
                  <p className="text-sm text-muted-foreground">← Drag to compare → <span className="ml-2 text-foreground font-medium">Same features. Different impression.</span></p>
                </div>
              </div>
            </section>

            {/* Right Sidebar */}
            <section className="flex-[0.8] flex flex-col gap-3">
              {/* Key Colors */}
              <div className="rounded-xl border border-border bg-card p-4 shadow-sm">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs uppercase tracking-wide text-muted-foreground font-bold">Key Colors</span>
                  <span className="text-xs text-muted-foreground font-medium">{selectedVibe}</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {Object.entries(vibeDetails[selectedVibe as keyof typeof vibeDetails].colors).map(([label, color]) => (
                    <div key={label} className="rounded-lg border border-border bg-muted/30 p-2 space-y-1.5">
                      <div className="flex items-center gap-1.5">
                        <div 
                          className="w-6 h-6 rounded border border-border shadow-sm" 
                          style={{ backgroundColor: color }}
                        />
                        <span className="text-xs font-medium text-foreground capitalize">{label}</span>
                      </div>
                      <div className="text-[10px] font-mono text-muted-foreground">{color}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Additional Options */}
              <div className="rounded-xl border border-border bg-card p-4 shadow-sm space-y-3">
                <div className="text-xs uppercase tracking-wide text-muted-foreground font-bold">Additional Options</div>
                
                <div className="space-y-2">
                  <Label className="text-sm">Code Format</Label>
                  <Select value={codeFormat} onValueChange={(v: any) => setCodeFormat(v)}>
                    <SelectTrigger>
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="tailwind">Tailwind CSS</SelectItem>
                      <SelectItem value="css">Vanilla CSS</SelectItem>
                      <SelectItem value="css-in-js">CSS-in-JS</SelectItem>
                      <SelectItem value="styled-components">Styled Components</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <Button 
                  variant="outline" 
                  className="w-full" 
                  size="sm"
                  onClick={handleGenerateCode}
                  disabled={generateCodeMutation.isPending}
                >
                  Generate & Copy Code
                </Button>

                <Button 
                  variant="default" 
                  className="w-full" 
                  size="sm"
                  onClick={handleDownloadPackage}
                  disabled={generateDownloadMutation.isPending}
                >
                  Download Theme Package
                </Button>

                <div className="pt-2 border-t border-border space-y-2">
                  <Input 
                    placeholder="Theme name (e.g., My SaaS Theme)"
                    value={themeName}
                    onChange={(e) => setThemeName(e.target.value)}
                  />
                  <Button 
                    variant="outline" 
                    className="w-full" 
                    size="sm"
                    onClick={handleSaveTheme}
                    disabled={saveThemeMutation.isPending}
                  >
                    Save Theme
                  </Button>
                </div>
              </div>

              {/* Custom Prompt */}
              <div className="rounded-xl border border-border bg-card p-4 shadow-sm space-y-2 flex-1 flex flex-col">
                <div className="flex items-center justify-between">
                  <span className="text-xs uppercase tracking-wide text-muted-foreground font-bold">Custom Prompt</span>
                  <Button variant="ghost" size="sm" onClick={handleCopyPrompt}>
                    Copy
                  </Button>
                </div>
                <textarea
                  className="flex-1 w-full text-xs font-mono rounded-lg border border-border bg-background px-3 py-2 focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all resize-none"
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                />
                <div className="text-[10px] text-muted-foreground">
                  {prompt.length} characters • ~{Math.ceil(prompt.length / 4)} tokens
                </div>
              </div>
            </section>
          </div>
        </main>
      </div>

      {/* API Key Modal */}
      <Dialog open={showApiKeyModal} onOpenChange={setShowApiKeyModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Configure API Keys</DialogTitle>
            <DialogDescription>
              Add your AI provider API keys to enable analysis features. Your keys are stored securely and never shared.
            </DialogDescription>
          </DialogHeader>
          <Tabs defaultValue="anthropic">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="anthropic">Claude</TabsTrigger>
              <TabsTrigger value="openai">ChatGPT</TabsTrigger>
              <TabsTrigger value="google">Gemini</TabsTrigger>
            </TabsList>
            <TabsContent value="anthropic" className="space-y-3">
              <div>
                <Label>Anthropic API Key</Label>
                <Input 
                  type="password"
                  placeholder="sk-ant-..."
                  value={apiKeys.anthropic}
                  onChange={(e) => setApiKeys({...apiKeys, anthropic: e.target.value})}
                />
              </div>
              <Button onClick={() => handleSaveApiKey("anthropic")}>Save Key</Button>
            </TabsContent>
            <TabsContent value="openai" className="space-y-3">
              <div>
                <Label>OpenAI API Key</Label>
                <Input 
                  type="password"
                  placeholder="sk-..."
                  value={apiKeys.openai}
                  onChange={(e) => setApiKeys({...apiKeys, openai: e.target.value})}
                />
              </div>
              <Button onClick={() => handleSaveApiKey("openai")}>Save Key</Button>
            </TabsContent>
            <TabsContent value="google" className="space-y-3">
              <div>
                <Label>Google AI API Key</Label>
                <Input 
                  type="password"
                  placeholder="AIza..."
                  value={apiKeys.google}
                  onChange={(e) => setApiKeys({...apiKeys, google: e.target.value})}
                />
              </div>
              <Button onClick={() => handleSaveApiKey("google")}>Save Key</Button>
            </TabsContent>
          </Tabs>
        </DialogContent>
      </Dialog>

      {/* Analysis Modal */}
      <Dialog open={showAnalysisModal} onOpenChange={setShowAnalysisModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Screenshot Analysis</DialogTitle>
          </DialogHeader>
          <div className="prose prose-sm max-w-none">
            <p className="whitespace-pre-wrap">{analysis}</p>
          </div>
        </DialogContent>
      </Dialog>

      {/* Saved Themes Modal */}
      <Dialog open={showSavedThemesModal} onOpenChange={setShowSavedThemesModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Your Saved Themes</DialogTitle>
          </DialogHeader>
          <div className="space-y-2 max-h-96 overflow-y-auto">
            {savedThemes && savedThemes.length > 0 ? (
              savedThemes.map((theme) => (
                <div key={theme.id} className="border rounded-lg p-3">
                  <div className="font-semibold">{theme.name}</div>
                  <div className="text-sm text-muted-foreground">{theme.vibe}</div>
                  <div className="flex gap-2 mt-2">
                    {Object.entries(JSON.parse(theme.colors)).map(([key, color]) => (
                      <div 
                        key={key}
                        className="w-6 h-6 rounded border" 
                        style={{ backgroundColor: color as string }}
                      />
                    ))}
                  </div>
                </div>
              ))
            ) : (
              <p className="text-sm text-muted-foreground text-center py-8">No saved themes yet</p>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
};

export default Home;
