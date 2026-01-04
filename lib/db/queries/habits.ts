/**
 * Habit query functions
 * All database operations for habits should go through these functions
 */

import { and, asc, desc, eq, ilike, inArray, isNull, or } from "drizzle-orm"
import { drizzle } from "drizzle-orm/postgres-js"
import type { Sql } from "postgres"
import type { Habit, HabitCategory, HabitInput, HabitFilters, HabitWithToday } from "@/lib/types/habit"
import {
  habits,
  habitCategories,
  habitTags,
  type CompletionType,
} from "@/drizzle/schema"

/**
 * Get all habits for a user with optional filters
 */
export async function getHabits(
  sql: Sql,
  userId: string,
  filters?: HabitFilters,
): Promise<Habit[]> {
  const db = drizzle(sql)

  const conditions = [
    eq(habits.userId, userId),
    filters?.includeArchived ? undefined : isNull(habits.archivedAt),
  ]

  // Search filter
  if (filters?.search) {
    conditions.push(
      or(
        ilike(habits.name, `%${filters.search}%`),
        ilike(habits.description || "", `%${filters.search}%`),
      )!,
    )
  }

  // Category filter
  if (filters?.category) {
    conditions.push(eq(habits.categoryId, filters.category))
  }

  // Completion type filter
  if (filters?.completionType) {
    conditions.push(eq(habits.completionType, filters.completionType))
  }

  // Active status filter
  if (filters?.isActive !== undefined) {
    conditions.push(eq(habits.isActive, filters.isActive))
  }

  const results = await db
    .select({
      id: habits.id,
      userId: habits.userId,
      name: habits.name,
      description: habits.description,
      emoji: habits.emoji,
      categoryId: habits.categoryId,
      color: habits.color,
      completionType: habits.completionType,
      targetValue: habits.targetValue,
      unit: habits.unit,
      frequencyConfig: habits.frequencyConfig,
      isActive: habits.isActive,
      archivedAt: habits.archivedAt,
      createdAt: habits.createdAt,
      updatedAt: habits.updatedAt,
    })
    .from(habits)
    .where(and(...conditions.filter(Boolean)))
    .orderBy(desc(habits.createdAt))

  return results as Habit[]
}

/**
 * Get habits with today's completion status
 */
export async function getHabitsWithToday(
  sql: Sql,
  userId: string,
  date: Date,
  filters?: HabitFilters,
): Promise<HabitWithToday[]> {
  const db = drizzle(sql)

  // Build conditions
  const conditions = [
    eq(habits.userId, userId),
    filters?.includeArchived ? undefined : isNull(habits.archivedAt),
  ]

  // Search filter
  if (filters?.search) {
    conditions.push(
      or(
        ilike(habits.name, `%${filters.search}%`),
        ilike(habits.description || "", `%${filters.search}%`),
      )!,
    )
  }

  // Category filter
  if (filters?.category) {
    conditions.push(eq(habits.categoryId, filters.category))
  }

  // Completion type filter
  if (filters?.completionType) {
    conditions.push(eq(habits.completionType, filters.completionType))
  }

  // Active status filter
  if (filters?.isActive !== undefined) {
    conditions.push(eq(habits.isActive, filters.isActive))
  }

  // Query habits with category names via LEFT JOIN
  const allHabits = await db
    .select({
      id: habits.id,
      userId: habits.userId,
      name: habits.name,
      description: habits.description,
      emoji: habits.emoji,
      categoryId: habits.categoryId,
      color: habits.color,
      completionType: habits.completionType,
      targetValue: habits.targetValue,
      unit: habits.unit,
      frequencyConfig: habits.frequencyConfig,
      isActive: habits.isActive,
      archivedAt: habits.archivedAt,
      createdAt: habits.createdAt,
      updatedAt: habits.updatedAt,
      // Category fields
      categoryName: habitCategories.name,
      categoryIcon: habitCategories.icon,
      categoryColor: habitCategories.color,
    })
    .from(habits)
    .leftJoin(habitCategories, eq(habits.categoryId, habitCategories.id))
    .where(and(...conditions.filter(Boolean)))
    .orderBy(desc(habits.createdAt))

  const habitIds = allHabits.map((h) => h.id)

  // Get today's completions
  const { habitCompletions } = await import("@/drizzle/schema")

  const todayCompletions = await db
    .select()
    .from(habitCompletions)
    .where(
      and(
        eq(habitCompletions.userId, userId),
        eq(habitCompletions.date, date),
        habitIds.length > 0 ? inArray(habitCompletions.habitId, habitIds) : undefined,
      ),
    )

  const completionMap = new Map(
    todayCompletions.map((c) => [
      c.habitId,
      { completed: true, value: c.value ?? null },
    ]),
  )

  return allHabits.map((habit) => ({
    ...habit,
    category: habit.categoryName ?? null,
    todayCompleted: completionMap.get(habit.id)?.completed ?? false,
    todayValue: completionMap.get(habit.id)?.value ?? null,
  })) as HabitWithToday[]
}

/**
 * Get a single habit by ID
 */
export async function getHabitById(
  sql: Sql,
  userId: string,
  habitId: string,
): Promise<Habit | null> {
  const db = drizzle(sql)

  const result = await db
    .select()
    .from(habits)
    .where(and(eq(habits.id, habitId), eq(habits.userId, userId)))
    .limit(1)

  return (result[0] as Habit | null) ?? null
}

/**
 * Create a new habit
 */
export async function createHabit(
  sql: Sql,
  userId: string,
  input: HabitInput,
): Promise<Habit> {
  const db = drizzle(sql)

  const habitId = crypto.randomUUID()

  const result = await db
    .insert(habits)
    .values({
      id: habitId,
      userId,
      name: input.name,
      description: input.description,
      emoji: input.emoji ?? "🎯",
      categoryId: input.categoryId,
      color: input.color,
      completionType: input.completionType,
      targetValue: input.targetValue,
      unit: input.unit,
      frequencyConfig: input.frequencyConfig,
      isActive: true,
    })
    .returning()

  // Add tags if provided
  if (input.tags && input.tags.length > 0) {
    await db.insert(habitTags).values(
      input.tags.map((tag) => ({
        habitId,
        tagName: tag,
      })),
    )
  }

  return result[0] as Habit
}

/**
 * Update an existing habit
 */
export async function updateHabit(
  sql: Sql,
  userId: string,
  habitId: string,
  input: Partial<HabitInput>,
): Promise<Habit> {
  const db = drizzle(sql)

  // First verify ownership
  const existing = await getHabitById(sql, userId, habitId)
  if (!existing) {
    throw new Error("Habit not found")
  }

  // Update habit
  const result = await db
    .update(habits)
    .set({
      name: input.name,
      description: input.description,
      emoji: input.emoji,
      categoryId: input.categoryId,
      color: input.color,
      targetValue: input.targetValue,
      unit: input.unit,
      frequencyConfig: input.frequencyConfig,
      updatedAt: new Date(),
    })
    .where(and(eq(habits.id, habitId), eq(habits.userId, userId)))
    .returning()

  // Update tags if provided
  if (input.tags) {
    // Delete existing tags
    await db.delete(habitTags).where(eq(habitTags.habitId, habitId))
    // Add new tags
    if (input.tags.length > 0) {
      await db.insert(habitTags).values(
        input.tags.map((tag) => ({
          habitId,
          tagName: tag,
        })),
      )
    }
  }

  return result[0] as Habit
}

/**
 * Archive a habit (soft delete)
 */
export async function archiveHabit(
  sql: Sql,
  userId: string,
  habitId: string,
): Promise<Habit> {
  const db = drizzle(sql)

  const result = await db
    .update(habits)
    .set({
      archivedAt: new Date(),
      isActive: false,
      updatedAt: new Date(),
    })
    .where(and(eq(habits.id, habitId), eq(habits.userId, userId)))
    .returning()

  return result[0] as Habit
}

/**
 * Unarchive a habit
 */
export async function unarchiveHabit(
  sql: Sql,
  userId: string,
  habitId: string,
): Promise<Habit> {
  const db = drizzle(sql)

  const result = await db
    .update(habits)
    .set({
      archivedAt: null,
      isActive: true,
      updatedAt: new Date(),
    })
    .where(and(eq(habits.id, habitId), eq(habits.userId, userId)))
    .returning()

  return result[0] as Habit
}

/**
 * Delete a habit (hard delete)
 */
export async function deleteHabit(sql: Sql, userId: string, habitId: string): Promise<void> {
  const db = drizzle(sql)

  await db
    .delete(habits)
    .where(and(eq(habits.id, habitId), eq(habits.userId, userId)))
}

/**
 * Bulk archive habits
 */
export async function bulkArchiveHabits(
  sql: Sql,
  userId: string,
  habitIds: string[],
): Promise<void> {
  const db = drizzle(sql)

  await db
    .update(habits)
    .set({
      archivedAt: new Date(),
      isActive: false,
      updatedAt: new Date(),
    })
    .where(
      and(
        inArray(habits.id, habitIds),
        eq(habits.userId, userId),
      ),
    )
}

/**
 * Bulk delete habits
 */
export async function bulkDeleteHabits(
  sql: Sql,
  userId: string,
  habitIds: string[],
): Promise<void> {
  const db = drizzle(sql)

  await db
    .delete(habits)
    .where(
      and(
        inArray(habits.id, habitIds),
        eq(habits.userId, userId),
      ),
    )
}

/**
 * Get all categories for a user
 */
export async function getCategories(sql: Sql, userId: string): Promise<HabitCategory[]> {
  const db = drizzle(sql)

  const results = await db
    .select()
    .from(habitCategories)
    .where(eq(habitCategories.userId, userId))
    .orderBy(habitCategories.name)

  return results as HabitCategory[]
}

/**
 * Create a category
 */
export async function createCategory(
  sql: Sql,
  userId: string,
  data: Pick<HabitCategory, "name" | "color" | "icon">,
): Promise<HabitCategory> {
  const db = drizzle(sql)

  const result = await db
    .insert(habitCategories)
    .values({
      userId,
      ...data,
    })
    .returning()

  return result[0] as HabitCategory
}

/**
 * Get tags for a habit
 */
export async function getHabitTags(sql: Sql, habitId: string): Promise<string[]> {
  const db = drizzle(sql)

  const results = await db
    .select({ tagName: habitTags.tagName })
    .from(habitTags)
    .where(eq(habitTags.habitId, habitId))

  return results.map((r) => r.tagName)
}

/**
 * Get all unique tags for a user
 */
export async function getAllUserTags(sql: Sql, userId: string): Promise<string[]> {
  const db = drizzle(sql)

  const results = await db
    .selectDistinct({ tagName: habitTags.tagName })
    .from(habitTags)
    .innerJoin(habits, eq(habitTags.habitId, habits.id))
    .where(eq(habits.userId, userId))

  return results.map((r) => r.tagName)
}
