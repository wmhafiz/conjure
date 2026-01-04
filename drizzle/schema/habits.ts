import {
  pgTable,
  text,
  integer,
  boolean,
  timestamp,
  jsonb,
} from "drizzle-orm/pg-core"
import { users } from "./users"

/**
 * Completion types for habits
 */
export const completionTypes = [
  "binary",
  "numeric",
  "duration",
  "progress",
  "text",
  "counter",
] as const
export type CompletionType = (typeof completionTypes)[number]

/**
 * Frequency configuration types
 */
export type FrequencyType = "daily" | "weekdays" | "weekends" | "custom" | "interval"

export interface FrequencyConfig {
  type: FrequencyType
  days?: number[] // 0-6 (Sunday-Saturday) for custom
  interval?: number // For interval: every X days
}

/**
 * Habit categories for organizing habits
 */
export const habitCategories = pgTable("habit_categories", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  color: text("color").default("#6366f1"),
  icon: text("icon"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
})

/**
 * Tags are stored as a junction table for many-to-many relationship
 */
export const habitTags = pgTable("habit_tags", {
  habitId: text("habit_id")
    .notNull()
    .references(() => habits.id, { onDelete: "cascade" }),
  tagName: text("tag_name").notNull(),
})

/**
 * Main habits table
 */
export const habits = pgTable("habits", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  name: text("name").notNull(),
  description: text("description"),
  emoji: text("emoji").notNull().default("🎯"),
  categoryId: text("category_id").references(() => habitCategories.id, {
    onDelete: "set null",
  }),
  color: text("color"),
  completionType: text("completion_type", {
    enum: completionTypes,
  })
    .notNull()
    .default("binary"),
  targetValue: integer("target_value"), // For numeric, duration, progress, counter
  unit: text("unit"), // e.g., "minutes", "kg", "pages"
  frequencyConfig: jsonb("frequency_config").$type<FrequencyConfig>(),
  isActive: boolean("is_active").notNull().default(true),
  archivedAt: timestamp("archived_at"),
  createdAt: timestamp("created_at").notNull().defaultNow(),
  updatedAt: timestamp("updated_at").notNull().defaultNow(),
})

export const habitsSchema = {
  habits,
  habitCategories,
  habitTags,
}
