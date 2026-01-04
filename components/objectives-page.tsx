"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent } from "@/components/ui/tabs"
import { Plus, LayoutGrid, List, Calendar } from "lucide-react"
import Link from "next/link"
import { ObjectivesDashboard } from "./objectives-dashboard"
import { ObjectivesKanban } from "./objectives-kanban"
import { ObjectivesTimeline } from "./objectives-timeline"

export function ObjectivesPage() {
  const [view, setView] = useState<"dashboard" | "kanban" | "timeline">("dashboard")

  return (
    <div className="space-y-6 pb-20 md:pb-0">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Objectives</h1>
          <p className="text-muted-foreground">Set and track your goals with linked habits</p>
        </div>
        <div className="flex gap-2">
          <Button asChild className="gap-2">
            <Link href="/objectives/new">
              <Plus className="w-4 h-4" />
              New Objective
            </Link>
          </Button>
        </div>
      </div>

      {/* View Toggle */}
      <div className="flex items-center gap-2">
        <div className="flex border border-border">
          <Button
            variant={view === "dashboard" ? "default" : "ghost"}
            size="sm"
            onClick={() => setView("dashboard")}
            className="gap-2 rounded-none"
          >
            <LayoutGrid className="w-4 h-4" />
            Dashboard
          </Button>
          <Button
            variant={view === "kanban" ? "default" : "ghost"}
            size="sm"
            onClick={() => setView("kanban")}
            className="gap-2 rounded-none"
          >
            <List className="w-4 h-4" />
            Kanban
          </Button>
          <Button
            variant={view === "timeline" ? "default" : "ghost"}
            size="sm"
            onClick={() => setView("timeline")}
            className="gap-2 rounded-none"
          >
            <Calendar className="w-4 h-4" />
            Timeline
          </Button>
        </div>
      </div>

      {/* Views */}
      <Tabs value={view} onValueChange={(v) => setView(v as typeof view)}>
        <TabsContent value="dashboard" className="mt-0">
          <ObjectivesDashboard />
        </TabsContent>

        <TabsContent value="kanban" className="mt-0">
          <ObjectivesKanban />
        </TabsContent>

        <TabsContent value="timeline" className="mt-0">
          <ObjectivesTimeline />
        </TabsContent>
      </Tabs>
    </div>
  )
}
