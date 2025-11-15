import { integer, pgTable, text, timestamp, varchar, boolean } from "drizzle-orm/pg-core";

export const users = pgTable("users", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  openId: varchar("open_id", { length: 255 }).notNull().unique(),
  name: varchar("name", { length: 255 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const userApiKeys = pgTable("user_api_keys", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  userId: integer("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  provider: varchar("provider", { length: 50 }).notNull(), // 'anthropic', 'openai', 'google'
  apiKey: text("api_key").notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const themes = pgTable("themes", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  userId: integer("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  name: varchar("name", { length: 255 }).notNull(),
  vibe: varchar("vibe", { length: 100 }).notNull(),
  colors: text("colors").notNull(), // JSON string
  prompt: text("prompt").notNull(),
  screenshot: text("screenshot"), // S3 URL
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const themeVersions = pgTable("theme_versions", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  themeId: integer("theme_id").notNull().references(() => themes.id, { onDelete: "cascade" }),
  versionNumber: integer("version_number").notNull(),
  colors: text("colors").notNull(), // JSON string
  prompt: text("prompt").notNull(),
  generatedCode: text("generated_code"), // JSON string with Tailwind, CSS, etc.
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

export const promptTemplates = pgTable("prompt_templates", {
  id: integer("id").primaryKey().generatedAlwaysAsIdentity(),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description").notNull(),
  template: text("template").notNull(),
  category: varchar("category", { length: 100 }).notNull(),
  isPublic: boolean("is_public").default(true).notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});
