"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Plus } from "lucide-react"
import Link from "next/link"
import { ActiveTimer } from "./active-timer"
import { TimeEntryList } from "./time-entry-list"
import { TimeWeeklyView } from "./time-weekly-view"
import { TimeReports } from "./time-reports"

export function TimeTrackingPage() {
  const [hasActiveTimer, setHasActiveTimer] = useState(false)

  return (
    <div className="space-y-6 pb-20 md:pb-0">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Time Tracking</h1>
          <p className="text-muted-foreground">Track time spent on habits, projects, and tasks</p>
        </div>
        <div className="flex gap-2">
          <Button asChild variant="outline" className="gap-2 bg-transparent">
            <Link href="/time/new">
              <Plus className="w-4 h-4" />
              Manual Entry
            </Link>
          </Button>
        </div>
      </div>

      {/* Active Timer */}
      <ActiveTimer isActive={hasActiveTimer} onToggle={() => setHasActiveTimer(!hasActiveTimer)} />

      {/* Time Views */}
      <Tabs defaultValue="today" className="w-full">
        <TabsList className="bg-card border border-border">
          <TabsTrigger value="today">Today</TabsTrigger>
          <TabsTrigger value="week">Week</TabsTrigger>
          <TabsTrigger value="reports">Reports</TabsTrigger>
        </TabsList>

        <TabsContent value="today" className="mt-4">
          <TimeEntryList view="today" />
        </TabsContent>

        <TabsContent value="week" className="mt-4">
          <TimeWeeklyView />
        </TabsContent>

        <TabsContent value="reports" className="mt-4">
          <TimeReports />
        </TabsContent>
      </Tabs>
    </div>
  )
}
