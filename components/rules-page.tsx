"use client"

import { useState } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from "@/components/ui/dropdown-menu"
import { Plus, Zap, MoreHorizontal, Edit, Trash2, Play, Pause, ChevronRight } from "lucide-react"
import { RuleBuilder } from "./rule-builder"

interface Rule {
  id: string
  name: string
  description: string
  trigger: { type: string; source: string; emoji: string }
  condition: string
  action: { type: string; target: string; emoji: string }
  enabled: boolean
  lastTriggered: string | null
  timesTriggered: number
}

const mockRules: Rule[] = [
  {
    id: "1",
    name: "Auto-complete Workout from Strava",
    description: "When a run is logged in Strava, complete the Exercise habit",
    trigger: { type: "Integration", source: "Strava", emoji: "🏃" },
    condition: "Activity type = Run AND Distance > 1km",
    action: { type: "Complete Habit", target: "Exercise", emoji: "💪" },
    enabled: true,
    lastTriggered: "2 hours ago",
    timesTriggered: 45,
  },
  {
    id: "2",
    name: "Sleep from Apple Health",
    description: "Sync sleep data to Sleep habit and measurement",
    trigger: { type: "Integration", source: "Apple Health", emoji: "🍎" },
    condition: "Sleep hours >= 7",
    action: { type: "Complete Habit", target: "Sleep", emoji: "😴" },
    enabled: true,
    lastTriggered: "Today",
    timesTriggered: 30,
  },
  {
    id: "3",
    name: "Weight Sync",
    description: "Sync weight from Withings scale to Weight measurement",
    trigger: { type: "Integration", source: "Withings", emoji: "⚖️" },
    condition: "New weight measurement",
    action: { type: "Log Measurement", target: "Weight", emoji: "📊" },
    enabled: true,
    lastTriggered: "Yesterday",
    timesTriggered: 28,
  },
  {
    id: "4",
    name: "Meditation Streak Celebration",
    description: "Send notification when meditation hits 30-day streak",
    trigger: { type: "Habit Event", source: "Meditation", emoji: "🧘" },
    condition: "Streak = 30",
    action: { type: "Notification", target: "Celebration", emoji: "🎉" },
    enabled: false,
    lastTriggered: null,
    timesTriggered: 1,
  },
]

export function RulesPage() {
  const [rules, setRules] = useState(mockRules)
  const [showBuilder, setShowBuilder] = useState(false)

  const toggleRule = (id: string) => {
    setRules(rules.map((r) => (r.id === id ? { ...r, enabled: !r.enabled } : r)))
  }

  return (
    <div className="space-y-6 pb-20 md:pb-0">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Automation Rules</h1>
          <p className="text-muted-foreground">Create powerful automations to streamline your habit tracking</p>
        </div>
        <Button onClick={() => setShowBuilder(true)} className="gap-2">
          <Plus className="w-4 h-4" />
          Create Rule
        </Button>
      </div>

      {/* Rules List */}
      <div className="space-y-4">
        {rules.map((rule) => (
          <Card key={rule.id} className={`bg-card border-border ${!rule.enabled && "opacity-60"}`}>
            <CardContent className="p-4">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4 flex-1">
                  <div className="w-10 h-10 bg-primary/10 flex items-center justify-center shrink-0">
                    <Zap className="w-5 h-5 text-primary" />
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-medium">{rule.name}</h3>
                      <Badge variant={rule.enabled ? "default" : "outline"}>{rule.enabled ? "Active" : "Paused"}</Badge>
                    </div>
                    <p className="text-sm text-muted-foreground mb-3">{rule.description}</p>

                    {/* Rule Flow */}
                    <div className="flex items-center gap-2 flex-wrap text-sm">
                      <div className="flex items-center gap-1 px-2 py-1 bg-background border border-border">
                        <span>{rule.trigger.emoji}</span>
                        <span>{rule.trigger.source}</span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-muted-foreground" />
                      <div className="px-2 py-1 bg-muted text-muted-foreground">{rule.condition}</div>
                      <ChevronRight className="w-4 h-4 text-muted-foreground" />
                      <div className="flex items-center gap-1 px-2 py-1 bg-secondary/20 border border-secondary/30">
                        <span>{rule.action.emoji}</span>
                        <span>{rule.action.target}</span>
                      </div>
                    </div>

                    {/* Stats */}
                    <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
                      <span>Triggered {rule.timesTriggered} times</span>
                      {rule.lastTriggered && <span>Last: {rule.lastTriggered}</span>}
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <Switch checked={rule.enabled} onCheckedChange={() => toggleRule(rule.id)} />

                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>
                        {rule.enabled ? <Pause className="w-4 h-4 mr-2" /> : <Play className="w-4 h-4 mr-2" />}
                        {rule.enabled ? "Pause" : "Enable"}
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Edit className="w-4 h-4 mr-2" />
                        Edit
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="text-destructive">
                        <Trash2 className="w-4 h-4 mr-2" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Rule Builder Modal */}
      <RuleBuilder open={showBuilder} onOpenChange={setShowBuilder} />
    </div>
  )
}
