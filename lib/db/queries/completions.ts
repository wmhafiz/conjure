/**
 * Habit completion query functions
 */

import { and, asc, between, desc, eq, gte, inArray, lte } from "drizzle-orm"
import { drizzle } from "drizzle-orm/postgres-js"
import type { Sql } from "postgres"
import type { HabitCompletion, CompletionInput, CalendarDay, HabitStats } from "@/lib/types/habit"
import { habitCompletions, habits } from "@/drizzle/schema"

/**
 * Get completions for a habit within a date range
 */
export async function getCompletions(
  sql: Sql,
  userId: string,
  habitId: string,
  startDate: Date,
  endDate: Date,
): Promise<HabitCompletion[]> {
  const db = drizzle(sql)

  const results = await db
    .select()
    .from(habitCompletions)
    .where(
      and(
        eq(habitCompletions.userId, userId),
        eq(habitCompletions.habitId, habitId),
        gte(habitCompletions.date, startDate),
        lte(habitCompletions.date, endDate),
      ),
    )
    .orderBy(asc(habitCompletions.date))

  return results as HabitCompletion[]
}

/**
 * Get all completions for a user on a specific date
 */
export async function getCompletionsByDate(
  sql: Sql,
  userId: string,
  date: Date,
): Promise<HabitCompletion[]> {
  const db = drizzle(sql)

  const results = await db
    .select()
    .from(habitCompletions)
    .where(
      and(
        eq(habitCompletions.userId, userId),
        eq(habitCompletions.date, date),
      ),
    )
    .orderBy(asc(habitCompletions.completedAt))

  return results as HabitCompletion[]
}

/**
 * Get today's completions for a user
 */
export async function getTodayCompletions(sql: Sql, userId: string): Promise<HabitCompletion[]> {
  const today = new Date()
  today.setHours(0, 0, 0, 0)

  return getCompletionsByDate(sql, userId, today)
}

/**
 * Get completion for a specific habit on a specific date
 */
export async function getCompletionByHabitAndDate(
  sql: Sql,
  userId: string,
  habitId: string,
  date: Date,
): Promise<HabitCompletion | null> {
  const db = drizzle(sql)

  const result = await db
    .select()
    .from(habitCompletions)
    .where(
      and(
        eq(habitCompletions.userId, userId),
        eq(habitCompletions.habitId, habitId),
        eq(habitCompletions.date, date),
      ),
    )
    .limit(1)

  return (result[0] as HabitCompletion | null) ?? null
}

/**
 * Create a new completion
 */
export async function createCompletion(
  sql: Sql,
  userId: string,
  input: CompletionInput,
): Promise<HabitCompletion> {
  const db = drizzle(sql)

  // Verify habit exists and belongs to user
  const habit = await db
    .select()
    .from(habits)
    .where(and(eq(habits.id, input.habitId), eq(habits.userId, userId)))
    .limit(1)

  if (!habit[0]) {
    throw new Error("Habit not found")
  }

  // Use provided date or today
  const date = input.date ? new Date(input.date) : new Date()
  date.setHours(0, 0, 0, 0)

  // Check if completion already exists for this date
  const existing = await getCompletionByHabitAndDate(sql, userId, input.habitId, date)

  if (existing) {
    throw new Error("Completion already exists for this date")
  }

  const result = await db
    .insert(habitCompletions)
    .values({
      habitId: input.habitId,
      userId,
      date,
      value: input.value,
      notes: input.notes,
      completedAt: new Date(),
      source: "manual",
    })
    .returning()

  return result[0] as HabitCompletion
}

/**
 * Update an existing completion
 */
export async function updateCompletion(
  sql: Sql,
  userId: string,
  completionId: string,
  input: Partial<Omit<CompletionInput, "habitId">>,
): Promise<HabitCompletion> {
  const db = drizzle(sql)

  const result = await db
    .update(habitCompletions)
    .set({
      value: input.value,
      notes: input.notes,
    })
    .where(and(eq(habitCompletions.id, completionId), eq(habitCompletions.userId, userId)))
    .returning()

  if (!result[0]) {
    throw new Error("Completion not found")
  }

  return result[0] as HabitCompletion
}

/**
 * Delete a completion
 */
export async function deleteCompletion(sql: Sql, userId: string, completionId: string): Promise<void> {
  const db = drizzle(sql)

  await db
    .delete(habitCompletions)
    .where(and(eq(habitCompletions.id, completionId), eq(habitCompletions.userId, userId)))
}

/**
 * Get calendar data for a habit (completion visualization)
 */
export async function getHabitCalendar(
  sql: Sql,
  userId: string,
  habitId: string,
  startDate: Date,
  endDate: Date,
): Promise<CalendarDay[]> {
  const completions = await getCompletions(sql, userId, habitId, startDate, endDate)
  const completionMap = new Map(
    completions.map((c) => [c.date.toISOString().split("T")[0], c]),
  )

  const days: CalendarDay[] = []
  const current = new Date(startDate)

  while (current <= endDate) {
    const dateKey = current.toISOString().split("T")[0]!
    const completion = completionMap.get(dateKey)

    days.push({
      date: new Date(current),
      completed: !!completion,
      value: completion?.value ?? null,
      // For binary completions, use 1, otherwise use value ratio
      level: completion
        ? completion.value
          ? Math.min(3, Math.ceil((completion.value / 100) * 3))
          : 1
        : 0,
    })

    current.setDate(current.getDate() + 1)
  }

  return days
}

/**
 * Get habit statistics
 */
export async function getHabitStats(
  sql: Sql,
  userId: string,
  habitId: string,
): Promise<HabitStats> {
  const { calculateCurrentStreak, calculateBestStreak } = await import("./streaks")

  const db = drizzle(sql)

  // Get habit to check target value for completion calculation
  const habitResult = await db
    .select()
    .from(habits)
    .where(and(eq(habits.id, habitId), eq(habits.userId, userId)))
    .limit(1)

  if (!habitResult[0]) {
    throw new Error("Habit not found")
  }

  const habit = habitResult[0]

  // Get all completions
  const allCompletions = await db
    .select()
    .from(habitCompletions)
    .where(
      and(
        eq(habitCompletions.userId, userId),
        eq(habitCompletions.habitId, habitId),
      ),
    )
    .orderBy(asc(habitCompletions.date))

  // Calculate total completions (considering target for non-binary types)
  let totalCompletions = 0
  for (const completion of allCompletions) {
    if (habit.completionType === "binary") {
      totalCompletions++
    } else if (habit.targetValue && completion.value) {
      if (completion.value >= habit.targetValue) {
        totalCompletions++
      }
    } else if (completion.value) {
      totalCompletions++
    }
  }

  // Get completions from last 30 days for rate calculation
  const thirtyDaysAgo = new Date()
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30)

  const recentCompletions = allCompletions.filter(
    (c) => c.date >= thirtyDaysAgo,
  )

  // Calculate completion rate (unique days completed / 30)
  const uniqueDays = new Set(recentCompletions.map((c) => c.date.toDateString())).size
  const completionRate = Math.round((uniqueDays / 30) * 100)

  // Get streaks
  const currentStreak = await calculateCurrentStreak(sql, userId, habitId)
  const bestStreak = await calculateBestStreak(sql, userId, habitId)

  // Calculate longest gap
  let longestGap = 0
  for (let i = 1; i < allCompletions.length; i++) {
    const daysDiff = Math.floor(
      (allCompletions[i]!.date.getTime() - allCompletions[i - 1]!.date.getTime()) /
        (1000 * 60 * 60 * 24),
    )
    if (daysDiff > longestGap) {
      longestGap = daysDiff
    }
  }

  return {
    habitId,
    totalCompletions,
    currentStreak,
    bestStreak,
    completionRate,
    longestGap,
    lastCompletionDate: allCompletions[allCompletions.length - 1]?.date ?? null,
  }
}

/**
 * Upsert completion (create if not exists, update if exists)
 */
export async function upsertCompletion(
  sql: Sql,
  userId: string,
  input: CompletionInput,
): Promise<HabitCompletion> {
  const date = input.date ? new Date(input.date) : new Date()
  date.setHours(0, 0, 0, 0)

  const existing = await getCompletionByHabitAndDate(sql, userId, input.habitId, date)

  if (existing) {
    return updateCompletion(sql, userId, existing.id, {
      value: input.value,
      notes: input.notes,
    })
  }

  return createCompletion(sql, userId, input)
}
