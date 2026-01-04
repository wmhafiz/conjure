import { AppShell } from "@/components/app-shell"
import { ObjectiveForm } from "@/components/objective-form"

export default function NewObjective() {
  return (
    <AppShell>
      <div className="max-w-2xl mx-auto pb-20 md:pb-0">
        <h1 className="text-2xl font-bold mb-6">Create New Objective</h1>
        <ObjectiveForm />
      </div>
    </AppShell>
  )
}
