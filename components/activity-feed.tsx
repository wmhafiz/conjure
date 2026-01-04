"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Activity, CheckCircle, Flame, Target, Clock } from "lucide-react"

const activities = [
  {
    type: "habit",
    message: "Completed Morning Meditation",
    time: "2 min ago",
    icon: CheckCircle,
  },
  {
    type: "streak",
    message: "14-day streak on Exercise",
    time: "1 hour ago",
    icon: Flame,
  },
  {
    type: "time",
    message: "Logged 2h 15m on Deep Work",
    time: "2 hours ago",
    icon: Clock,
  },
  {
    type: "objective",
    message: "Run 500km: 68% complete",
    time: "Yesterday",
    icon: Target,
  },
  {
    type: "habit",
    message: "Completed Journal",
    time: "Yesterday",
    icon: CheckCircle,
  },
]

export function ActivityFeed() {
  return (
    <Card className="bg-card border-border h-full">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold flex items-center gap-2">
          <Activity className="w-5 h-5 text-muted-foreground" />
          Recent Activity
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {activities.map((activity, index) => (
          <div key={index} className="flex items-start gap-3 p-2 bg-background border border-border">
            <activity.icon className="w-4 h-4 mt-0.5 text-muted-foreground shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-sm">{activity.message}</p>
              <p className="text-xs text-muted-foreground">{activity.time}</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
