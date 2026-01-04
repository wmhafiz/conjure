import { pgTable, text, integer, timestamp, boolean } from "drizzle-orm/pg-core"
import { habits } from "./habits"
import { users } from "./users"

/**
 * Completion source types
 */
export const completionSources = ["manual", "integration", "rule", "shortcut"] as const
export type CompletionSource = (typeof completionSources)[number]

/**
 * Habit completions - records when a habit is completed
 */
export const habitCompletions = pgTable("habit_completions", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  habitId: text("habit_id")
    .notNull()
    .references(() => habits.id, { onDelete: "cascade" }),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  date: timestamp("date", { precision: 3, mode: "date" }).notNull(), // Date without time for daily tracking
  value: integer("value"), // For numeric types: actual value, for binary: 1 if completed
  notes: text("notes"),
  completedAt: timestamp("completed_at").notNull().defaultNow(),
  source: text("source", { enum: completionSources })
    .notNull()
    .default("manual"),
})

/**
 * Habit streaks - cached streak data
 * Updated on each completion for performance
 */
export const habitStreaks = pgTable("habit_streaks", {
  id: text("id").primaryKey().$defaultFn(() => crypto.randomUUID()),
  habitId: text("habit_id")
    .notNull()
    .references(() => habits.id, { onDelete: "cascade" }),
  userId: text("user_id")
    .notNull()
    .references(() => users.id, { onDelete: "cascade" }),
  startDate: timestamp("start_date").notNull(),
  endDate: timestamp("end_date").notNull(),
  streakLength: integer("streak_length").notNull(), // In days
  isCurrent: boolean("is_current").notNull().default(false), // Whether this is the active streak
})

export const habitCompletionsSchema = {
  habitCompletions,
  habitStreaks,
}
