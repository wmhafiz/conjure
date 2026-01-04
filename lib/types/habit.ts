/**
 * Core type definitions for the Habit Management feature
 */

import type { CompletionType, FrequencyConfig, FrequencyType } from "@/drizzle/schema/habits"

/**
 * User DTO - minimal user representation
 */
export interface User {
  id: string
  email: string
  name?: string | null
  avatar?: string | null
  timezone: string
  createdAt: Date
  updatedAt: Date
}

/**
 * Habit Category
 */
export interface HabitCategory {
  id: string
  userId: string
  name: string
  color: string
  icon?: string | null
  createdAt: Date
  updatedAt: Date
}

/**
 * Frequency configuration interface
 */
export interface HabitFrequencyConfig extends FrequencyConfig {}

/**
 * Habit - main entity
 */
export interface Habit {
  id: string
  userId: string
  name: string
  description?: string | null
  emoji: string
  categoryId?: string | null
  color?: string | null
  completionType: CompletionType
  targetValue?: number | null
  unit?: string | null
  frequencyConfig?: HabitFrequencyConfig | null
  isActive: boolean
  archivedAt?: Date | null
  createdAt: Date
  updatedAt: Date
  // Computed fields (not in DB, added by queries)
  currentStreak?: number
  bestStreak?: number
  todayCompleted?: boolean
  todayValue?: number | null
  category?: HabitCategory | null
  tags?: string[]
  completionCount?: number
}

/**
 * Habit completion record
 */
export interface HabitCompletion {
  id: string
  habitId: string
  userId: string
  date: Date // Date without time (UTC midnight)
  value?: number | null
  notes?: string | null
  completedAt: Date
  source: "manual" | "integration" | "rule" | "shortcut"
}

/**
 * Habit streak record
 */
export interface HabitStreak {
  id: string
  habitId: string
  userId: string
  startDate: Date
  endDate: Date
  streakLength: number
  isCurrent: boolean
}

/**
 * Habit with today's completion status
 */
export interface HabitWithToday extends Habit {
  todayCompleted: boolean
  todayValue?: number | null
}

/**
 * Habit statistics
 */
export interface HabitStats {
  habitId: string
  totalCompletions: number
  currentStreak: number
  bestStreak: number
  completionRate: number // percentage over last 30 days
  longestGap: number // days
  lastCompletionDate?: Date | null
}

/**
 * Calendar day with completion status
 */
export interface CalendarDay {
  date: Date
  completed: boolean
  value?: number | null
  level?: number // For intensity visualization (0-3)
}

/**
 * Completion input for creating/updating completions
 */
export interface CompletionInput {
  habitId: string
  date?: Date // defaults to today
  value?: number | null
  notes?: string | null
}

/**
 * Habit input for creating/updating habits
 */
export interface HabitInput {
  name: string
  description?: string | null
  emoji?: string
  categoryId?: string | null
  color?: string | null
  completionType: CompletionType
  targetValue?: number | null
  unit?: string | null
  frequencyConfig?: HabitFrequencyConfig | null
  tags?: string[]
}

/**
 * Habit filter options
 */
export interface HabitFilters {
  search?: string
  category?: string | null
  tags?: string[]
  isActive?: boolean
  includeArchived?: boolean
  completionType?: CompletionType
}

/**
 * Bulk operation input
 */
export interface BulkOperationInput {
  habitIds: string[]
  operation: "archive" | "delete" | "activate" | "deactivate"
}
