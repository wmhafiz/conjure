import { AppShell } from "@/components/app-shell"
import { TimeEntryForm } from "@/components/time-entry-form"

export default function NewTimeEntry() {
  return (
    <AppShell>
      <div className="max-w-2xl mx-auto pb-20 md:pb-0">
        <h1 className="text-2xl font-bold mb-6">Log Time Entry</h1>
        <TimeEntryForm />
      </div>
    </AppShell>
  )
}
