"use server"

/**
 * Server actions for habit completions
 * These are called from the client components
 */

import { revalidatePath } from "next/cache"
import { eq } from "drizzle-orm"
import { db, sql } from "@/lib/db"
import { getUserId } from "@/lib/auth/placeholder"
import type {
  HabitCompletion,
  CompletionInput,
  CalendarDay,
  HabitStats,
} from "@/lib/types/habit"
import {
  getCompletions,
  getCompletionsByDate,
  getTodayCompletions,
  getCompletionByHabitAndDate,
  createCompletion as dbCreateCompletion,
  updateCompletion,
  deleteCompletion as dbDeleteCompletion,
  getHabitCalendar,
  getHabitStats,
  upsertCompletion as dbUpsertCompletion,
} from "@/lib/db/queries/completions"
import { updateStreakAfterCompletion, getStreakData } from "@/lib/db/queries/streaks"

/**
 * Get completions for a habit within a date range
 */
export async function getHabitCompletions(
  habitId: string,
  startDate: Date,
  endDate: Date,
): Promise<HabitCompletion[]> {
  const userId = getUserId()
  return getCompletions(sql, userId, habitId, startDate, endDate)
}

/**
 * Get all completions for a specific date
 */
export async function getDayCompletions(date: Date): Promise<HabitCompletion[]> {
  const userId = getUserId()
  return getCompletionsByDate(sql, userId, date)
}

/**
 * Get today's completions
 */
export async function getTodayCompletionsAction(): Promise<HabitCompletion[]> {
  const userId = getUserId()
  return getTodayCompletions(sql, userId)
}

/**
 * Get completion for a specific habit on a specific date
 */
export async function getHabitCompletion(
  habitId: string,
  date: Date,
): Promise<HabitCompletion | null> {
  const userId = getUserId()
  return getCompletionByHabitAndDate(sql, userId, habitId, date)
}

/**
 * Create a new completion
 */
export async function createCompletion(input: CompletionInput): Promise<HabitCompletion> {
  const userId = getUserId()
  const completion = await dbCreateCompletion(sql, userId, input)

  // Update streak after completion
  await updateStreakAfterCompletion(sql, userId, input.habitId, new Date())

  revalidatePath("/habits")
  revalidatePath("/")
  revalidatePath(`/habits/${input.habitId}`)

  return completion
}

/**
 * Quick complete a habit (binary completion)
 */
export async function completeHabit(habitId: string): Promise<HabitCompletion> {
  return createCompletion({
    habitId,
    value: 1,
  })
}

/**
 * Quick uncomplete a habit (remove today's completion)
 */
export async function uncompleteHabit(habitId: string): Promise<void> {
  const userId = getUserId()
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const existing = await getCompletionByHabitAndDate(sql, userId, habitId, today)

  if (existing) {
    await dbDeleteCompletion(sql, userId, existing.id)
  }

  revalidatePath("/habits")
  revalidatePath("/")
  revalidatePath(`/habits/${habitId}`)
}

/**
 * Update a completion (for numeric/progress types)
 */
export async function updateHabitCompletion(
  completionId: string,
  input: Partial<Omit<CompletionInput, "habitId">>,
): Promise<HabitCompletion> {
  const userId = getUserId()
  const completion = await updateCompletion(sql, userId, completionId, input)

  revalidatePath("/habits")
  revalidatePath(`/habits/${completion.habitId}`)

  return completion
}

/**
 * Delete a completion
 */
export async function deleteCompletion(completionId: string): Promise<void> {
  const userId = getUserId()

  // Get habit ID before deleting for revalidation
  const { habitCompletions } = await import("@/drizzle/schema")
  const completion = await db
    .select()
    .from(habitCompletions)
    .where(eq(habitCompletions.id, completionId))
    .limit(1)

  await dbDeleteCompletion(sql, userId, completionId)

  if (completion[0]) {
    revalidatePath("/habits")
    revalidatePath("/")
    revalidatePath(`/habits/${completion[0]!.habitId}`)
  }
}

/**
 * Upsert a completion (create if not exists, update if exists)
 */
export async function upsertCompletion(input: CompletionInput): Promise<HabitCompletion> {
  const userId = getUserId()
  const completion = await dbUpsertCompletion(sql, userId, input)

  // Update streak after completion
  await updateStreakAfterCompletion(sql, userId, input.habitId, new Date())

  revalidatePath("/habits")
  revalidatePath("/")
  revalidatePath(`/habits/${input.habitId}`)

  return completion
}

/**
 * Set habit value (for numeric/counter/progress types)
 * Creates or updates today's completion
 */
export async function setHabitValue(
  habitId: string,
  value: number,
): Promise<HabitCompletion> {
  return upsertCompletion({
    habitId,
    value,
  })
}

/**
 * Increment a counter habit
 */
export async function incrementHabitCounter(habitId: string, amount = 1): Promise<HabitCompletion> {
  const userId = getUserId()
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const existing = await getCompletionByHabitAndDate(sql, userId, habitId, today)
  const newValue = (existing?.value ?? 0) + amount

  return upsertCompletion({
    habitId,
    value: newValue,
  })
}

/**
 * Get calendar data for a habit
 */
export async function getHabitCalendarData(
  habitId: string,
  startDate: Date,
  endDate: Date,
): Promise<CalendarDay[]> {
  const userId = getUserId()
  return getHabitCalendar(sql, userId, habitId, startDate, endDate)
}

/**
 * Get statistics for a habit
 */
export async function getHabitStatistics(habitId: string): Promise<HabitStats> {
  const userId = getUserId()
  return getHabitStats(sql, userId, habitId)
}

/**
 * Get streak data for a habit
 */
export async function getHabitStreaks(habitId: string) {
  const userId = getUserId()
  return getStreakData(sql, userId, habitId)
}
