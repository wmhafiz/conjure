"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { TrendingUp, TrendingDown, Minus, Edit, Trash2, Download } from "lucide-react"
import { cn } from "@/lib/utils"

interface Measurement {
  id: string
  name: string
  emoji: string
  type: string
  unit: string
  category: string
  latestValue: string | number
  previousValue: string | number
  trend: "up" | "down" | "neutral"
  trendGood: boolean
  lastUpdated: string
  history: { date: string; value: number }[]
}

interface MeasurementDetailModalProps {
  measurement: Measurement | null
  onClose: () => void
}

const extendedHistory = [
  { date: "Jan 14", value: 75.2, note: "" },
  { date: "Jan 13", value: 75.4, note: "" },
  { date: "Jan 12", value: 75.6, note: "After workout" },
  { date: "Jan 11", value: 75.8, note: "" },
  { date: "Jan 10", value: 75.5, note: "" },
  { date: "Jan 9", value: 75.9, note: "" },
  { date: "Jan 8", value: 76.1, note: "Morning weigh-in" },
]

export function MeasurementDetailModal({ measurement, onClose }: MeasurementDetailModalProps) {
  if (!measurement) return null

  const getTrendIcon = () => {
    const colorClass = measurement.trendGood ? "text-secondary" : "text-destructive"
    switch (measurement.trend) {
      case "up":
        return <TrendingUp className={cn("w-5 h-5", colorClass)} />
      case "down":
        return <TrendingDown className={cn("w-5 h-5", colorClass)} />
      default:
        return <Minus className="w-5 h-5 text-muted-foreground" />
    }
  }

  const maxValue = Math.max(...measurement.history.map((h) => h.value))
  const minValue = Math.min(...measurement.history.map((h) => h.value))
  const avgValue = measurement.history.reduce((sum, h) => sum + h.value, 0) / measurement.history.length

  return (
    <Dialog open={!!measurement} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3">
            <span className="text-3xl">{measurement.emoji}</span>
            <div>
              <p className="text-xl font-bold">{measurement.name}</p>
              <Badge variant="outline">{measurement.category}</Badge>
            </div>
          </DialogTitle>
        </DialogHeader>

        {/* Current Stats */}
        <div className="grid grid-cols-3 gap-4 py-4">
          <div className="text-center p-3 bg-background border border-border">
            <p className="text-2xl font-bold">
              {measurement.latestValue}
              <span className="text-sm font-normal text-muted-foreground">{measurement.unit}</span>
            </p>
            <p className="text-xs text-muted-foreground">Current</p>
          </div>
          <div className="text-center p-3 bg-background border border-border">
            <div className="flex items-center justify-center gap-1">
              {getTrendIcon()}
              <p className="text-lg font-bold">
                {measurement.trend === "down" ? "-" : "+"}
                {Math.abs(Number(measurement.latestValue) - Number(measurement.previousValue)).toFixed(1)}
              </p>
            </div>
            <p className="text-xs text-muted-foreground">Change</p>
          </div>
          <div className="text-center p-3 bg-background border border-border">
            <p className="text-2xl font-bold">{avgValue.toFixed(1)}</p>
            <p className="text-xs text-muted-foreground">Average</p>
          </div>
        </div>

        <Tabs defaultValue="chart" className="w-full">
          <TabsList className="bg-card border border-border">
            <TabsTrigger value="chart">Chart</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
            <TabsTrigger value="stats">Stats</TabsTrigger>
          </TabsList>

          <TabsContent value="chart" className="mt-4">
            <div className="h-32 flex items-end gap-2 p-4 bg-background border border-border">
              {measurement.history.map((point, index) => {
                const heightPercentage = ((point.value - minValue + 0.5) / (maxValue - minValue + 1)) * 100

                return (
                  <div key={index} className="flex-1 flex flex-col items-center gap-1">
                    <div className="w-full flex items-end h-20">
                      <div className="w-full bg-primary" style={{ height: `${heightPercentage}%` }} />
                    </div>
                    <span className="text-xs text-muted-foreground">{point.date}</span>
                  </div>
                )
              })}
            </div>
          </TabsContent>

          <TabsContent value="history" className="mt-4 space-y-2 max-h-64 overflow-y-auto">
            {extendedHistory.map((entry, index) => (
              <div key={index} className="flex items-center justify-between p-3 bg-background border border-border">
                <div>
                  <p className="font-medium">{entry.date}</p>
                  {entry.note && <p className="text-xs text-muted-foreground">{entry.note}</p>}
                </div>
                <p className="font-bold">
                  {entry.value} <span className="text-sm font-normal text-muted-foreground">{measurement.unit}</span>
                </p>
              </div>
            ))}
          </TabsContent>

          <TabsContent value="stats" className="mt-4 space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 bg-background border border-border">
                <p className="text-sm text-muted-foreground">Highest</p>
                <p className="text-xl font-bold">
                  {maxValue} {measurement.unit}
                </p>
              </div>
              <div className="p-3 bg-background border border-border">
                <p className="text-sm text-muted-foreground">Lowest</p>
                <p className="text-xl font-bold">
                  {minValue} {measurement.unit}
                </p>
              </div>
              <div className="p-3 bg-background border border-border">
                <p className="text-sm text-muted-foreground">Average</p>
                <p className="text-xl font-bold">
                  {avgValue.toFixed(1)} {measurement.unit}
                </p>
              </div>
              <div className="p-3 bg-background border border-border">
                <p className="text-sm text-muted-foreground">Entries</p>
                <p className="text-xl font-bold">{measurement.history.length}</p>
              </div>
            </div>
          </TabsContent>
        </Tabs>

        {/* Actions */}
        <div className="flex gap-2 pt-4">
          <Button variant="outline" size="icon" className="bg-transparent">
            <Edit className="w-4 h-4" />
          </Button>
          <Button variant="outline" size="icon" className="bg-transparent">
            <Download className="w-4 h-4" />
          </Button>
          <Button variant="outline" size="icon" className="bg-transparent text-destructive">
            <Trash2 className="w-4 h-4" />
          </Button>
          <Button className="flex-1 ml-auto">Log New Entry</Button>
        </div>
      </DialogContent>
    </Dialog>
  )
}
