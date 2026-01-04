"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import {
  Search,
  Plus,
  Check,
  Link2,
  Heart,
  Footprints,
  Moon,
  Scale,
  Zap,
  Droplets,
  Flame,
  Activity,
  Wind,
  Brain,
  Timer,
} from "lucide-react"

interface HaeMetric {
  id: string
  name: string
  type: string
  unit: string
  icon: React.ReactNode
  category: "activity" | "heart" | "body" | "sleep" | "nutrition" | "other"
  lastValue?: string
  lastSynced?: string
  mapped: boolean
  mappedTo?: string
  autoComplete: boolean
  linkedHabits?: string[]
}

const haeMetrics: HaeMetric[] = [
  {
    id: "step_count",
    name: "Step Count",
    type: "step_count",
    unit: "steps",
    icon: <Footprints className="w-4 h-4" />,
    category: "activity",
    lastValue: "8,234",
    lastSynced: "3 min ago",
    mapped: true,
    mappedTo: "Daily Steps",
    autoComplete: true,
    linkedHabits: ["10k Steps Challenge"],
  },
  {
    id: "heart_rate",
    name: "Heart Rate",
    type: "heart_rate",
    unit: "bpm",
    icon: <Heart className="w-4 h-4" />,
    category: "heart",
    lastValue: "72",
    lastSynced: "3 min ago",
    mapped: true,
    mappedTo: "Heart Rate",
    autoComplete: false,
  },
  {
    id: "resting_heart_rate",
    name: "Resting Heart Rate",
    type: "resting_heart_rate",
    unit: "bpm",
    icon: <Heart className="w-4 h-4" />,
    category: "heart",
    lastValue: "62",
    lastSynced: "Today",
    mapped: false,
    autoComplete: false,
  },
  {
    id: "heart_rate_variability",
    name: "Heart Rate Variability",
    type: "hrv",
    unit: "ms",
    icon: <Activity className="w-4 h-4" />,
    category: "heart",
    lastValue: "45",
    lastSynced: "Today",
    mapped: false,
    autoComplete: false,
  },
  {
    id: "weight",
    name: "Weight",
    type: "weight",
    unit: "kg",
    icon: <Scale className="w-4 h-4" />,
    category: "body",
    lastValue: "75.2",
    lastSynced: "This morning",
    mapped: true,
    mappedTo: "Body Weight",
    autoComplete: true,
    linkedHabits: ["Log Daily Weight"],
  },
  {
    id: "body_fat",
    name: "Body Fat Percentage",
    type: "body_fat",
    unit: "%",
    icon: <Scale className="w-4 h-4" />,
    category: "body",
    lastValue: "18.5",
    lastSynced: "This morning",
    mapped: false,
    autoComplete: false,
  },
  {
    id: "sleep_analysis",
    name: "Sleep Duration",
    type: "sleep_analysis",
    unit: "hours",
    icon: <Moon className="w-4 h-4" />,
    category: "sleep",
    lastValue: "7.5",
    lastSynced: "Today",
    mapped: true,
    mappedTo: "Sleep Duration",
    autoComplete: true,
    linkedHabits: ["Get 8 Hours Sleep"],
  },
  {
    id: "deep_sleep",
    name: "Deep Sleep",
    type: "deep_sleep",
    unit: "min",
    icon: <Moon className="w-4 h-4" />,
    category: "sleep",
    lastValue: "95",
    lastSynced: "Today",
    mapped: false,
    autoComplete: false,
  },
  {
    id: "rem_sleep",
    name: "REM Sleep",
    type: "rem_sleep",
    unit: "min",
    icon: <Brain className="w-4 h-4" />,
    category: "sleep",
    lastValue: "110",
    lastSynced: "Today",
    mapped: false,
    autoComplete: false,
  },
  {
    id: "active_energy",
    name: "Active Energy Burned",
    type: "active_energy",
    unit: "kcal",
    icon: <Flame className="w-4 h-4" />,
    category: "activity",
    lastValue: "450",
    lastSynced: "3 min ago",
    mapped: true,
    mappedTo: "Calories Burned",
    autoComplete: false,
  },
  {
    id: "exercise_time",
    name: "Exercise Time",
    type: "exercise_time",
    unit: "min",
    icon: <Timer className="w-4 h-4" />,
    category: "activity",
    lastValue: "45",
    lastSynced: "3 min ago",
    mapped: false,
    autoComplete: false,
  },
  {
    id: "water_intake",
    name: "Water Intake",
    type: "water",
    unit: "ml",
    icon: <Droplets className="w-4 h-4" />,
    category: "nutrition",
    lastValue: "1,500",
    lastSynced: "1 hour ago",
    mapped: false,
    autoComplete: false,
  },
  {
    id: "respiratory_rate",
    name: "Respiratory Rate",
    type: "respiratory_rate",
    unit: "breaths/min",
    icon: <Wind className="w-4 h-4" />,
    category: "other",
    lastValue: "14",
    lastSynced: "Today",
    mapped: false,
    autoComplete: false,
  },
  {
    id: "blood_oxygen",
    name: "Blood Oxygen (SpO2)",
    type: "blood_oxygen",
    unit: "%",
    icon: <Droplets className="w-4 h-4" />,
    category: "other",
    lastValue: "98",
    lastSynced: "Today",
    mapped: false,
    autoComplete: false,
  },
]

const existingMeasurements = [
  "Daily Steps",
  "Heart Rate",
  "Body Weight",
  "Sleep Duration",
  "Calories Burned",
  "Water Intake",
  "Blood Pressure",
]

const categories = [
  { id: "all", name: "All Metrics" },
  { id: "activity", name: "Activity" },
  { id: "heart", name: "Heart" },
  { id: "body", name: "Body" },
  { id: "sleep", name: "Sleep" },
  { id: "nutrition", name: "Nutrition" },
  { id: "other", name: "Other" },
]

export function HaeMetricMappings() {
  const [search, setSearch] = useState("")
  const [category, setCategory] = useState("all")
  const [metrics, setMetrics] = useState(haeMetrics)

  const filteredMetrics = metrics.filter((m) => {
    const matchesSearch = m.name.toLowerCase().includes(search.toLowerCase())
    const matchesCategory = category === "all" || m.category === category
    return matchesSearch && matchesCategory
  })

  const mappedCount = metrics.filter((m) => m.mapped).length

  const handleToggleMapping = (id: string) => {
    setMetrics(metrics.map((m) => (m.id === id ? { ...m, mapped: !m.mapped } : m)))
  }

  const handleToggleAutoComplete = (id: string) => {
    setMetrics(metrics.map((m) => (m.id === id ? { ...m, autoComplete: !m.autoComplete } : m)))
  }

  return (
    <div className="space-y-4">
      {/* Header Stats */}
      <div className="flex items-center justify-between p-4 bg-card border">
        <div>
          <p className="text-sm text-muted-foreground">Metrics Mapped</p>
          <p className="text-2xl font-bold">
            {mappedCount} / {metrics.length}
          </p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" className="gap-2 bg-transparent">
            <Zap className="w-4 h-4" />
            Auto-Map All
          </Button>
          <Button className="gap-2">
            <Check className="w-4 h-4" />
            Save Mappings
          </Button>
        </div>
      </div>

      {/* Filters */}
      <Card className="bg-card border">
        <CardContent className="pt-4">
          <div className="flex flex-col sm:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Search metrics..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9"
              />
            </div>
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger className="w-full sm:w-[180px]">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((cat) => (
                  <SelectItem key={cat.id} value={cat.id}>
                    {cat.name}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Metrics List */}
      <div className="space-y-3">
        {filteredMetrics.map((metric) => (
          <Card key={metric.id} className={`bg-card border ${metric.mapped ? "border-primary/30" : ""}`}>
            <CardContent className="p-4">
              <div className="flex flex-col lg:flex-row lg:items-center gap-4">
                {/* Metric Info */}
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <div
                    className={`w-10 h-10 flex items-center justify-center shrink-0 ${metric.mapped ? "bg-primary/20 text-primary" : "bg-secondary"}`}
                  >
                    {metric.icon}
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h3 className="font-medium truncate">{metric.name}</h3>
                      {metric.mapped && (
                        <Badge variant="secondary" className="bg-primary/20 text-primary border-primary/30 shrink-0">
                          <Link2 className="w-3 h-3 mr-1" />
                          Mapped
                        </Badge>
                      )}
                    </div>
                    <div className="flex items-center gap-3 text-sm text-muted-foreground">
                      <span>
                        Latest:{" "}
                        <span className="text-foreground font-medium">
                          {metric.lastValue} {metric.unit}
                        </span>
                      </span>
                      <span>•</span>
                      <span>{metric.lastSynced}</span>
                    </div>
                  </div>
                </div>

                {/* Mapping Controls */}
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3 lg:gap-4">
                  <div className="flex items-center gap-2 w-full sm:w-auto">
                    <Label className="text-sm text-muted-foreground whitespace-nowrap">Map to:</Label>
                    <Select value={metric.mappedTo || ""}>
                      <SelectTrigger className="w-full sm:w-[180px]">
                        <SelectValue placeholder="Select measurement" />
                      </SelectTrigger>
                      <SelectContent>
                        {existingMeasurements.map((m) => (
                          <SelectItem key={m} value={m}>
                            {m}
                          </SelectItem>
                        ))}
                        <SelectItem value="__create__">
                          <span className="flex items-center gap-2">
                            <Plus className="w-3 h-3" />
                            Create New
                          </span>
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2">
                      <Switch
                        id={`auto-${metric.id}`}
                        checked={metric.autoComplete}
                        onCheckedChange={() => handleToggleAutoComplete(metric.id)}
                        disabled={!metric.mapped}
                      />
                      <Label htmlFor={`auto-${metric.id}`} className="text-sm whitespace-nowrap">
                        Auto-complete
                      </Label>
                    </div>
                    <Switch checked={metric.mapped} onCheckedChange={() => handleToggleMapping(metric.id)} />
                  </div>
                </div>
              </div>

              {/* Linked Habits */}
              {metric.linkedHabits && metric.linkedHabits.length > 0 && (
                <div className="mt-3 pt-3 border-t border-border/50">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs text-muted-foreground">Auto-completes:</span>
                    {metric.linkedHabits.map((habit) => (
                      <Badge key={habit} variant="outline" className="text-xs">
                        <Zap className="w-3 h-3 mr-1 text-yellow-500" />
                        {habit}
                      </Badge>
                    ))}
                    <Button variant="ghost" size="sm" className="h-6 text-xs bg-transparent">
                      <Plus className="w-3 h-3 mr-1" />
                      Add Rule
                    </Button>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
