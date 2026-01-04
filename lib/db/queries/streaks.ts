/**
 * Streak calculation utilities
 * Handles current streak, historical streaks, and streak preservation
 */

import { and, asc, desc, eq } from "drizzle-orm"
import { drizzle } from "drizzle-orm/postgres-js"
import type { Sql } from "postgres"
import { habitCompletions, habitStreaks, habits } from "@/drizzle/schema"

/**
 * Calculate the current streak for a habit
 * Considers consecutive days of completion
 */
export async function calculateCurrentStreak(
  dbClient: Sql,
  userId: string,
  habitId: string,
): Promise<number> {
  const db = drizzle(dbClient)

  // Get habit to check frequency config
  const habitResult = await db
    .select()
    .from(habits)
    .where(and(eq(habits.id, habitId), eq(habits.userId, userId)))
    .limit(1)

  if (!habitResult[0]) {
    return 0
  }

  const habit = habitResult[0]

  // Get all completions ordered by date descending
  const completions = await db
    .select({ date: habitCompletions.date })
    .from(habitCompletions)
    .where(
      and(
        eq(habitCompletions.userId, userId),
        eq(habitCompletions.habitId, habitId),
      ),
    )
    .orderBy(desc(habitCompletions.date))

  if (completions.length === 0) {
    return 0
  }

  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const yesterday = new Date(today)
  yesterday.setDate(yesterday.getDate() - 1)

  const mostRecent = new Date(completions[0]!.date)
  mostRecent.setHours(0, 0, 0, 0)

  // Check if the most recent completion is today or yesterday
  // If older than yesterday, streak is broken
  if (mostRecent < yesterday) {
    return 0
  }

  // Count consecutive days backwards from today
  let streak = 0
  let checkDate = mostRecent

  for (let i = 0; i < completions.length; i++) {
    const completionDate = new Date(completions[i]!.date)
    completionDate.setHours(0, 0, 0, 0)

    if (completionDate.getTime() === checkDate.getTime()) {
      streak++
      checkDate = new Date(checkDate)
      checkDate.setDate(checkDate.getDate() - 1)
    } else if (completionDate < checkDate) {
      // Gap found, streak broken
      break
    }
  }

  return streak
}

/**
 * Calculate the best (longest) streak for a habit
 */
export async function calculateBestStreak(
  dbClient: Sql,
  userId: string,
  habitId: string,
): Promise<number> {
  const db = drizzle(dbClient)

  // Check cached value first
  const cached = await db
    .select({ streakLength: habitStreaks.streakLength })
    .from(habitStreaks)
    .where(
      and(
        eq(habitStreaks.userId, userId),
        eq(habitStreaks.habitId, habitId),
      ),
    )
    .orderBy(desc(habitStreaks.streakLength))
    .limit(1)

  if (cached.length > 0) {
    return cached[0]!.streakLength
  }

  // If no cached streaks, calculate from completions
  const completions = await db
    .select({ date: habitCompletions.date })
    .from(habitCompletions)
    .where(
      and(
        eq(habitCompletions.userId, userId),
        eq(habitCompletions.habitId, habitId),
      ),
    )
    .orderBy(asc(habitCompletions.date))

  if (completions.length === 0) {
    return 0
  }

  let bestStreak = 1
  let currentStreak = 1

  for (let i = 1; i < completions.length; i++) {
    const prevDate = new Date(completions[i - 1]!.date)
    const currDate = new Date(completions[i]!.date)
    prevDate.setHours(0, 0, 0, 0)
    currDate.setHours(0, 0, 0, 0)

    const dayDiff = (currDate.getTime() - prevDate.getTime()) / (1000 * 60 * 60 * 24)

    if (dayDiff === 1) {
      currentStreak++
      if (currentStreak > bestStreak) {
        bestStreak = currentStreak
      }
    } else {
      currentStreak = 1
    }
  }

  return Math.max(bestStreak, 1)
}

/**
 * Get top 5 historical streaks for a habit
 */
export async function getHistoricalStreaks(
  dbClient: Sql,
  userId: string,
  habitId: string,
): Promise<
  Array<{
    startDate: Date
    endDate: Date
    streakLength: number
  }>
> {
  const db = drizzle(dbClient)

  const streaks = await db
    .select()
    .from(habitStreaks)
    .where(
      and(
        eq(habitStreaks.userId, userId),
        eq(habitStreaks.habitId, habitId),
        eq(habitStreaks.isCurrent, false),
      ),
    )
    .orderBy(desc(habitStreaks.streakLength))
    .limit(5)

  return streaks.map((s) => ({
    startDate: s.startDate,
    endDate: s.endDate,
    streakLength: s.streakLength,
  }))
}

/**
 * Update streak data after a completion is logged
 * This should be called whenever a completion is created
 */
export async function updateStreakAfterCompletion(
  dbClient: Sql,
  userId: string,
  habitId: string,
  completionDate: Date,
): Promise<void> {
  const db = drizzle(dbClient)

  const currentStreak = await calculateCurrentStreak(dbClient, userId, habitId)
  const bestStreak = await calculateBestStreak(dbClient, userId, habitId)

  // Get or create current streak record
  const currentStreakRecord = await db
    .select()
    .from(habitStreaks)
    .where(
      and(
        eq(habitStreaks.userId, userId),
        eq(habitStreaks.habitId, habitId),
        eq(habitStreaks.isCurrent, true),
      ),
    )
    .limit(1)

  completionDate.setHours(0, 0, 0, 0)

  if (currentStreakRecord.length > 0) {
    // Update existing streak
    const streakStart = new Date(completionDate)
    streakStart.setDate(streakStart.getDate() - currentStreak + 1)

    await db
      .update(habitStreaks)
      .set({
        startDate: streakStart,
        endDate: completionDate,
        streakLength: currentStreak,
      })
      .where(eq(habitStreaks.id, currentStreakRecord[0]!.id))

    // If this is a new best streak, archive the old one
    if (currentStreak > bestStreak) {
      await db
        .update(habitStreaks)
        .set({ isCurrent: false })
        .where(
          and(
            eq(habitStreaks.userId, userId),
            eq(habitStreaks.habitId, habitId),
            eq(habitStreaks.isCurrent, false),
          ),
        )
    }
  } else {
    // Create new streak record
    const streakStart = new Date(completionDate)
    streakStart.setDate(streakStart.getDate() - currentStreak + 1)

    await db.insert(habitStreaks).values({
      habitId,
      userId,
      startDate: streakStart,
      endDate: completionDate,
      streakLength: currentStreak,
      isCurrent: true,
    })
  }

  // Archive previous streak if the current streak was broken and restarted
  const allStreaks = await db
    .select()
    .from(habitStreaks)
    .where(
      and(
        eq(habitStreaks.userId, userId),
        eq(habitStreaks.habitId, habitId),
      ),
    )
    .orderBy(desc(habitStreaks.endDate))

  // Keep only top 5 historical streaks + current streak
  if (allStreaks.length > 6) {
    const toDelete = allStreaks.slice(6)
    for (const streak of toDelete) {
      await db.delete(habitStreaks).where(eq(habitStreaks.id, streak.id))
    }
  }
}

/**
 * Get streak data for a habit including current and historical
 */
export async function getStreakData(
  dbClient: Sql,
  userId: string,
  habitId: string,
): Promise<{
  currentStreak: number
  bestStreak: number
  historicalStreaks: Array<{
    startDate: Date
    endDate: Date
    streakLength: number
  }>
}> {
  const currentStreak = await calculateCurrentStreak(dbClient, userId, habitId)
  const bestStreak = await calculateBestStreak(dbClient, userId, habitId)
  const historicalStreaks = await getHistoricalStreaks(dbClient, userId, habitId)

  return {
    currentStreak,
    bestStreak,
    historicalStreaks,
  }
}

/**
 * Check if a streak should be preserved (skip day feature)
 * This allows users to skip a day without breaking their streak
 */
export function shouldPreserveStreak(
  habitFrequency: { type: string; skipDaysAllowed?: number },
  daysSinceLastCompletion: number,
): boolean {
  // For daily habits, allow 1 skip day per week by default
  // This can be configured per habit
  const skipDaysAllowed = habitFrequency.skipDaysAllowed ?? 1

  return daysSinceLastCompletion <= skipDaysAllowed
}

/**
 * Get all streaks for a user (for dashboard/leaderboard)
 */
export async function getAllUserStreaks(
  dbClient: Sql,
  userId: string,
): Promise<
  Array<{
    habitId: string
    habitName: string
    emoji: string
    currentStreak: number
    bestStreak: number
  }>
> {
  const db = drizzle(dbClient)

  // Get all active habits
  const userHabits = await db
    .select()
    .from(habits)
    .where(eq(habits.userId, userId))

  const streaks = []

  for (const habit of userHabits) {
    const currentStreak = await calculateCurrentStreak(dbClient, userId, habit.id)
    const bestStreak = await calculateBestStreak(dbClient, userId, habit.id)

    streaks.push({
      habitId: habit.id,
      habitName: habit.name,
      emoji: habit.emoji,
      currentStreak,
      bestStreak,
    })
  }

  return streaks.sort((a, b) => b.currentStreak - a.currentStreak)
}
