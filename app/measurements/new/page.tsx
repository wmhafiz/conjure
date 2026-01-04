import { AppShell } from "@/components/app-shell"
import { MeasurementForm } from "@/components/measurement-form"

export default function NewMeasurement() {
  return (
    <AppShell>
      <div className="max-w-2xl mx-auto pb-20 md:pb-0">
        <h1 className="text-2xl font-bold mb-6">Log Measurement</h1>
        <MeasurementForm />
      </div>
    </AppShell>
  )
}
