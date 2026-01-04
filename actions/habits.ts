"use server"

/**
 * Server actions for habit CRUD operations
 * These are called from the client components
 */

import { revalidatePath } from "next/cache"
import { db, sql } from "@/lib/db"
import { getUserId } from "@/lib/auth/placeholder"
import type {
  Habit,
  HabitInput,
  HabitFilters,
  HabitCategory,
  BulkOperationInput,
  HabitWithToday,
} from "@/lib/types/habit"
import {
  getHabits,
  getHabitsWithToday,
  getHabitById,
  createHabit as dbCreateHabit,
  updateHabit as dbUpdateHabit,
  archiveHabit as dbArchiveHabit,
  unarchiveHabit as dbUnarchiveHabit,
  deleteHabit as dbDeleteHabit,
  bulkArchiveHabits,
  bulkDeleteHabits,
  getCategories,
  createCategory as dbCreateCategory,
  getHabitTags,
  getAllUserTags,
} from "@/lib/db/queries/habits"

/**
 * Get all habits for the current user
 */
export async function getUserHabits(filters?: HabitFilters): Promise<Habit[]> {
  const userId = getUserId()
  return getHabits(sql, userId, filters)
}

/**
 * Get habits with today's completion status
 */
export async function getHabitsForToday(
  date?: Date,
  filters?: HabitFilters,
): Promise<HabitWithToday[]> {
  const userId = getUserId()
  return getHabitsWithToday(sql, userId, date ?? new Date(), filters)
}

/**
 * Get a single habit by ID
 */
export async function getHabit(habitId: string): Promise<Habit | null> {
  const userId = getUserId()
  const habit = await getHabitById(sql, userId, habitId)

  if (!habit) {
    return null
  }

  // Get tags
  const tags = await getHabitTags(sql, habitId)
  return { ...habit, tags }
}

/**
 * Create a new habit
 */
export async function createHabit(input: HabitInput): Promise<Habit> {
  const userId = getUserId()
  const habit = await dbCreateHabit(sql, userId, input)

  revalidatePath("/habits")
  revalidatePath("/")

  return habit
}

/**
 * Update an existing habit
 */
export async function updateHabit(
  habitId: string,
  input: Partial<HabitInput>,
): Promise<Habit> {
  const userId = getUserId()
  const habit = await dbUpdateHabit(sql, userId, habitId, input)

  revalidatePath("/habits")
  revalidatePath(`/habits/${habitId}`)

  return habit
}

/**
 * Archive a habit (soft delete)
 */
export async function archiveHabit(habitId: string): Promise<Habit> {
  const userId = getUserId()
  const habit = await dbArchiveHabit(sql, userId, habitId)

  revalidatePath("/habits")
  revalidatePath("/")

  return habit
}

/**
 * Unarchive a habit
 */
export async function unarchiveHabit(habitId: string): Promise<Habit> {
  const userId = getUserId()
  const habit = await dbUnarchiveHabit(sql, userId, habitId)

  revalidatePath("/habits")

  return habit
}

/**
 * Delete a habit permanently
 */
export async function deleteHabit(habitId: string): Promise<void> {
  const userId = getUserId()
  await dbDeleteHabit(sql, userId, habitId)

  revalidatePath("/habits")
  revalidatePath("/")
}

/**
 * Bulk operations on habits
 */
export async function bulkHabitsOperation(input: BulkOperationInput): Promise<void> {
  const userId = getUserId()

  switch (input.operation) {
    case "archive":
      await bulkArchiveHabits(sql, userId, input.habitIds)
      break
    case "delete":
      await bulkDeleteHabits(sql, userId, input.habitIds)
      break
    case "activate":
      // Unarchive all habits
      for (const habitId of input.habitIds) {
        await dbUnarchiveHabit(sql, userId, habitId)
      }
      break
    case "deactivate":
      // Archive all habits
      await bulkArchiveHabits(sql, userId, input.habitIds)
      break
  }

  revalidatePath("/habits")
  revalidatePath("/")
}

/**
 * Get all categories for the current user
 */
export async function getUserCategories(): Promise<HabitCategory[]> {
  const userId = getUserId()
  return getCategories(sql, userId)
}

/**
 * Create a new category
 */
export async function createCategory(data: Pick<HabitCategory, "name" | "color" | "icon">): Promise<HabitCategory> {
  const userId = getUserId()
  return dbCreateCategory(sql, userId, data)
}

/**
 * Get all tags for the current user
 */
export async function getUserTags(): Promise<string[]> {
  const userId = getUserId()
  return getAllUserTags(sql, userId)
}
