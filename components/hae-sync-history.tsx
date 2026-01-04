"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Check, X, AlertCircle, RefreshCw, Activity, Clock, Download } from "lucide-react"

interface SyncEvent {
  id: string
  timestamp: string
  status: "success" | "error" | "partial"
  metricsProcessed: number
  workoutsProcessed: number
  duration: string
  errors?: string[]
}

const syncHistory: SyncEvent[] = [
  {
    id: "1",
    timestamp: "Jan 4, 2026, 2:30 PM",
    status: "success",
    metricsProcessed: 12,
    workoutsProcessed: 2,
    duration: "1.2s",
  },
  {
    id: "2",
    timestamp: "Jan 4, 2026, 2:00 PM",
    status: "success",
    metricsProcessed: 12,
    workoutsProcessed: 1,
    duration: "0.9s",
  },
  {
    id: "3",
    timestamp: "Jan 4, 2026, 1:30 PM",
    status: "success",
    metricsProcessed: 12,
    workoutsProcessed: 0,
    duration: "0.8s",
  },
  {
    id: "4",
    timestamp: "Jan 4, 2026, 1:00 PM",
    status: "partial",
    metricsProcessed: 10,
    workoutsProcessed: 0,
    duration: "2.1s",
    errors: ["Failed to parse sleep_phases metric", "Unknown metric: meditation_minutes"],
  },
  {
    id: "5",
    timestamp: "Jan 4, 2026, 12:30 PM",
    status: "success",
    metricsProcessed: 12,
    workoutsProcessed: 0,
    duration: "0.7s",
  },
  {
    id: "6",
    timestamp: "Jan 4, 2026, 12:00 PM",
    status: "error",
    metricsProcessed: 0,
    workoutsProcessed: 0,
    duration: "5.0s",
    errors: ["Connection timeout - HAE server unreachable"],
  },
  {
    id: "7",
    timestamp: "Jan 4, 2026, 11:30 AM",
    status: "success",
    metricsProcessed: 12,
    workoutsProcessed: 1,
    duration: "1.1s",
  },
]

const getStatusIcon = (status: SyncEvent["status"]) => {
  switch (status) {
    case "success":
      return <Check className="w-4 h-4 text-green-500" />
    case "error":
      return <X className="w-4 h-4 text-red-500" />
    case "partial":
      return <AlertCircle className="w-4 h-4 text-yellow-500" />
  }
}

const getStatusBadge = (status: SyncEvent["status"]) => {
  switch (status) {
    case "success":
      return <Badge className="bg-green-500/20 text-green-400 border-green-500/30">Success</Badge>
    case "error":
      return <Badge className="bg-red-500/20 text-red-400 border-red-500/30">Failed</Badge>
    case "partial":
      return <Badge className="bg-yellow-500/20 text-yellow-400 border-yellow-500/30">Partial</Badge>
  }
}

export function HaeSyncHistory() {
  const successCount = syncHistory.filter((s) => s.status === "success").length
  const totalCount = syncHistory.length

  return (
    <div className="space-y-4">
      {/* Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="bg-card border">
          <CardContent className="p-4">
            <div className="text-sm text-muted-foreground">Success Rate</div>
            <div className="text-2xl font-bold text-green-400">{Math.round((successCount / totalCount) * 100)}%</div>
          </CardContent>
        </Card>
        <Card className="bg-card border">
          <CardContent className="p-4">
            <div className="text-sm text-muted-foreground">Total Syncs (24h)</div>
            <div className="text-2xl font-bold">{totalCount}</div>
          </CardContent>
        </Card>
        <Card className="bg-card border">
          <CardContent className="p-4">
            <div className="text-sm text-muted-foreground">Avg Duration</div>
            <div className="text-2xl font-bold">1.1s</div>
          </CardContent>
        </Card>
        <Card className="bg-card border">
          <CardContent className="p-4">
            <div className="text-sm text-muted-foreground">Metrics Today</div>
            <div className="text-2xl font-bold">82</div>
          </CardContent>
        </Card>
      </div>

      {/* History List */}
      <Card className="bg-card border">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle>Sync History</CardTitle>
            <CardDescription>Recent webhook events from Health Auto Export</CardDescription>
          </div>
          <Button variant="outline" size="sm" className="gap-2 bg-transparent">
            <Download className="w-4 h-4" />
            Export Logs
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            {syncHistory.map((event) => (
              <div
                key={event.id}
                className={`p-4 border ${
                  event.status === "error"
                    ? "bg-red-500/5 border-red-500/20"
                    : event.status === "partial"
                      ? "bg-yellow-500/5 border-yellow-500/20"
                      : "bg-secondary/30"
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-secondary flex items-center justify-center">
                      {getStatusIcon(event.status)}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium">{event.timestamp}</span>
                        {getStatusBadge(event.status)}
                      </div>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                        <span className="flex items-center gap-1">
                          <Activity className="w-3 h-3" />
                          {event.metricsProcessed} metrics
                        </span>
                        <span className="flex items-center gap-1">
                          <RefreshCw className="w-3 h-3" />
                          {event.workoutsProcessed} workouts
                        </span>
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {event.duration}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                {event.errors && event.errors.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-border/50">
                    <div className="text-sm text-muted-foreground mb-1">Errors:</div>
                    <ul className="space-y-1">
                      {event.errors.map((error, idx) => (
                        <li key={idx} className="text-sm text-red-400 flex items-start gap-2">
                          <X className="w-3 h-3 mt-0.5 shrink-0" />
                          {error}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
