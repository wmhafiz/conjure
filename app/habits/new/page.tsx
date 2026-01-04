import { AppShell } from "@/components/app-shell"
import { HabitForm } from "@/components/habit-form"

export default function NewHabit() {
  return (
    <AppShell>
      <div className="max-w-2xl mx-auto pb-20 md:pb-0">
        <h1 className="text-2xl font-bold mb-6">Create New Habit</h1>
        <HabitForm />
      </div>
    </AppShell>
  )
}
