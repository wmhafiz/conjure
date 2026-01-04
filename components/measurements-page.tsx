"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import Link from "next/link"
import { MeasurementsList } from "./measurements-list"
import { MeasurementQuickLog } from "./measurement-quick-log"
import { MeasurementCharts } from "./measurement-charts"

export function MeasurementsPage() {
  const [quickLogOpen, setQuickLogOpen] = useState(false)

  return (
    <div className="space-y-6 pb-20 md:pb-0">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Measurements</h1>
          <p className="text-muted-foreground">Track your health metrics, body data, and custom measurements</p>
        </div>
        <div className="flex gap-2">
          <Button onClick={() => setQuickLogOpen(true)} variant="outline" className="gap-2 bg-transparent">
            <Plus className="w-4 h-4" />
            Quick Log
          </Button>
          <Button asChild className="gap-2">
            <Link href="/measurements/new">
              <Plus className="w-4 h-4" />
              New Type
            </Link>
          </Button>
        </div>
      </div>

      {/* Quick Log Modal */}
      <MeasurementQuickLog open={quickLogOpen} onOpenChange={setQuickLogOpen} />

      {/* Charts Overview */}
      <MeasurementCharts />

      {/* Measurements List */}
      <MeasurementsList />
    </div>
  )
}
