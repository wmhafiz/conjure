import { AppShell } from "@/components/app-shell"
import { HabitForm } from "@/components/habit-form"
import { getCategories } from "@/lib/db/queries/habits"
import { sql } from "@/lib/db"
import { getUserId } from "@/lib/auth/placeholder"

export default async function NewHabit() {
  const userId = getUserId()
  const categories = await getCategories(sql, userId)

  return (
    <AppShell>
      <div className="max-w-2xl mx-auto pb-20 md:pb-0">
        <h1 className="text-2xl font-bold mb-6">Create New Habit</h1>
        <HabitForm categories={categories} />
      </div>
    </AppShell>
  )
}
