"use client"

import { TodayHabits } from "./today-habits"
import { StreakLeaderboard } from "./streak-leaderboard"
import { KPICards } from "./kpi-cards"
import { ActivityFeed } from "./activity-feed"
import { QuickActions } from "./quick-actions"
import { ObjectivesProgress } from "./objectives-progress"
import { TimeTrackingSummary } from "./time-tracking-summary"

export function Dashboard() {
  return (
    <div className="space-y-6 pb-20 md:pb-0">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Dashboard</h1>
          <p className="text-muted-foreground">Welcome back! Here's your progress for today.</p>
        </div>
        <QuickActions />
      </div>

      {/* KPI Cards */}
      <KPICards />

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's Habits - Takes 2 columns */}
        <div className="lg:col-span-2">
          <TodayHabits />
        </div>

        {/* Streak Leaderboard */}
        <div>
          <StreakLeaderboard />
        </div>
      </div>

      {/* Secondary Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Objectives Progress */}
        <div>
          <ObjectivesProgress />
        </div>

        {/* Time Tracking Summary */}
        <div>
          <TimeTrackingSummary />
        </div>

        {/* Activity Feed */}
        <div>
          <ActivityFeed />
        </div>
      </div>
    </div>
  )
}
