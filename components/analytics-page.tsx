"use client"

import { useState } from "react"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { HabitAnalytics } from "./habit-analytics"
import { HabitRelationshipGraph } from "./habit-relationship-graph"
import { CorrelationInsights } from "./correlation-insights"
import { OverallStats } from "./overall-stats"

export function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState("30d")

  return (
    <div className="space-y-6 pb-20 md:pb-0">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Analytics & Insights</h1>
          <p className="text-muted-foreground">Understand your habits, patterns, and correlations</p>
        </div>
      </div>

      {/* Overall Stats */}
      <OverallStats />

      {/* Analytics Tabs */}
      <Tabs defaultValue="habits" className="w-full">
        <TabsList className="bg-card border border-border">
          <TabsTrigger value="habits">Habit Analytics</TabsTrigger>
          <TabsTrigger value="graph">Relationship Graph</TabsTrigger>
          <TabsTrigger value="insights">Insights</TabsTrigger>
        </TabsList>

        <TabsContent value="habits" className="mt-4">
          <HabitAnalytics />
        </TabsContent>

        <TabsContent value="graph" className="mt-4">
          <HabitRelationshipGraph />
        </TabsContent>

        <TabsContent value="insights" className="mt-4">
          <CorrelationInsights />
        </TabsContent>
      </Tabs>
    </div>
  )
}
