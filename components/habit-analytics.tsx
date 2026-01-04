"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"

const habitStats = [
  {
    name: "Morning Meditation",
    emoji: "🧘",
    completionRate: 92,
    currentStreak: 14,
    longestStreak: 45,
    totalCompletions: 280,
    bestDay: "Tuesday",
    worstDay: "Sunday",
  },
  {
    name: "Exercise",
    emoji: "💪",
    completionRate: 78,
    currentStreak: 7,
    longestStreak: 30,
    totalCompletions: 156,
    bestDay: "Monday",
    worstDay: "Saturday",
  },
  {
    name: "Read 30 min",
    emoji: "📚",
    completionRate: 85,
    currentStreak: 21,
    longestStreak: 60,
    totalCompletions: 220,
    bestDay: "Sunday",
    worstDay: "Friday",
  },
  {
    name: "Journal",
    emoji: "✍️",
    completionRate: 65,
    currentStreak: 10,
    longestStreak: 25,
    totalCompletions: 180,
    bestDay: "Wednesday",
    worstDay: "Monday",
  },
]

const weeklyData = [
  { day: "Mon", rate: 85 },
  { day: "Tue", rate: 92 },
  { day: "Wed", rate: 78 },
  { day: "Thu", rate: 88 },
  { day: "Fri", rate: 72 },
  { day: "Sat", rate: 65 },
  { day: "Sun", rate: 70 },
]

export function HabitAnalytics() {
  return (
    <div className="space-y-6">
      {/* Weekly Pattern */}
      <Card className="bg-card border-border">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg font-semibold">Weekly Completion Pattern</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-end justify-between gap-2 h-32">
            {weeklyData.map((day, index) => (
              <div key={index} className="flex-1 flex flex-col items-center gap-2">
                <div className="w-full flex items-end h-24">
                  <div
                    className={cn("w-full transition-all", day.rate >= 80 ? "bg-secondary" : "bg-primary/60")}
                    style={{ height: `${day.rate}%` }}
                  />
                </div>
                <div className="text-center">
                  <p className="text-xs text-muted-foreground">{day.day}</p>
                  <p className="text-sm font-medium">{day.rate}%</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-border">
            <p className="text-sm text-muted-foreground">
              <span className="text-secondary font-medium">Best day:</span> Tuesday (92%){" "}
              <span className="mx-2">|</span>
              <span className="text-destructive font-medium">Worst day:</span> Saturday (65%)
            </p>
          </div>
        </CardContent>
      </Card>

      {/* Individual Habit Stats */}
      <Card className="bg-card border-border">
        <CardHeader className="pb-3">
          <CardTitle className="text-lg font-semibold">Habit Performance</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {habitStats.map((habit, index) => (
            <div key={index} className="p-4 bg-background border border-border">
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{habit.emoji}</span>
                  <div>
                    <p className="font-medium">{habit.name}</p>
                    <p className="text-sm text-muted-foreground">{habit.totalCompletions} total completions</p>
                  </div>
                </div>
                <Badge variant={habit.completionRate >= 80 ? "default" : "outline"} className="bg-secondary/20">
                  {habit.completionRate}%
                </Badge>
              </div>

              <Progress
                value={habit.completionRate}
                className={cn("h-2 mb-3", habit.completionRate >= 80 && "[&>div]:bg-secondary")}
              />

              <div className="grid grid-cols-4 gap-4 text-center text-sm">
                <div>
                  <p className="text-muted-foreground">Current</p>
                  <p className="font-bold text-primary">{habit.currentStreak}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Longest</p>
                  <p className="font-bold">{habit.longestStreak}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Best Day</p>
                  <p className="font-bold text-secondary">{habit.bestDay}</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Worst Day</p>
                  <p className="font-bold text-destructive">{habit.worstDay}</p>
                </div>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}
