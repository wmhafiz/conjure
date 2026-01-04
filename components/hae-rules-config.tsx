"use client"

import type React from "react"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { Plus, Zap, ArrowRight, Footprints, Moon, Scale, Heart, Check, Trash2, Edit2 } from "lucide-react"

interface HaeRule {
  id: string
  name: string
  enabled: boolean
  trigger: {
    metric: string
    metricIcon: React.ReactNode
  }
  condition: {
    operator: string
    value: string
    unit: string
  }
  action: {
    type: string
    target: string
  }
  lastTriggered?: string
  triggerCount: number
}

const existingRules: HaeRule[] = [
  {
    id: "1",
    name: "10k Steps Achievement",
    enabled: true,
    trigger: {
      metric: "Step Count",
      metricIcon: <Footprints className="w-4 h-4" />,
    },
    condition: {
      operator: ">=",
      value: "10000",
      unit: "steps",
    },
    action: {
      type: "Complete Habit",
      target: "10k Steps Challenge",
    },
    lastTriggered: "Yesterday",
    triggerCount: 12,
  },
  {
    id: "2",
    name: "Daily Weight Log",
    enabled: true,
    trigger: {
      metric: "Weight",
      metricIcon: <Scale className="w-4 h-4" />,
    },
    condition: {
      operator: "any",
      value: "",
      unit: "",
    },
    action: {
      type: "Complete Habit",
      target: "Log Daily Weight",
    },
    lastTriggered: "Today",
    triggerCount: 28,
  },
  {
    id: "3",
    name: "8 Hours Sleep",
    enabled: true,
    trigger: {
      metric: "Sleep Duration",
      metricIcon: <Moon className="w-4 h-4" />,
    },
    condition: {
      operator: ">=",
      value: "480",
      unit: "minutes",
    },
    action: {
      type: "Complete Habit",
      target: "Get 8 Hours Sleep",
    },
    lastTriggered: "2 days ago",
    triggerCount: 8,
  },
  {
    id: "4",
    name: "Low Resting HR Alert",
    enabled: false,
    trigger: {
      metric: "Resting Heart Rate",
      metricIcon: <Heart className="w-4 h-4" />,
    },
    condition: {
      operator: "<",
      value: "50",
      unit: "bpm",
    },
    action: {
      type: "Notification",
      target: "Low resting heart rate detected",
    },
    lastTriggered: "Never",
    triggerCount: 0,
  },
]

const ruleTemplates = [
  {
    name: "Step Goal Achievement",
    description: "Complete habit when daily steps exceed target",
    metric: "Step Count",
    icon: <Footprints className="w-5 h-5" />,
  },
  {
    name: "Sleep Quality Tracker",
    description: "Complete habit when sleep duration meets goal",
    metric: "Sleep Duration",
    icon: <Moon className="w-5 h-5" />,
  },
  {
    name: "Weight Logging",
    description: "Auto-complete habit when weight is recorded",
    metric: "Weight",
    icon: <Scale className="w-5 h-5" />,
  },
  {
    name: "Heart Rate Monitor",
    description: "Get notified when heart rate is unusual",
    metric: "Heart Rate",
    icon: <Heart className="w-5 h-5" />,
  },
]

export function HaeRulesConfig() {
  const [rules, setRules] = useState(existingRules)
  const [showTemplates, setShowTemplates] = useState(false)

  const handleToggleRule = (id: string) => {
    setRules(rules.map((r) => (r.id === id ? { ...r, enabled: !r.enabled } : r)))
  }

  const enabledCount = rules.filter((r) => r.enabled).length

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="flex items-center justify-between p-4 bg-card border">
        <div>
          <p className="text-sm text-muted-foreground">Active Rules</p>
          <p className="text-2xl font-bold">
            {enabledCount} / {rules.length}
          </p>
        </div>
        <Button className="gap-2" onClick={() => setShowTemplates(!showTemplates)}>
          <Plus className="w-4 h-4" />
          Create Rule
        </Button>
      </div>

      {/* Templates */}
      {showTemplates && (
        <Card className="bg-card border">
          <CardHeader>
            <CardTitle>Quick Start Templates</CardTitle>
            <CardDescription>Choose a template to create a new auto-complete rule</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {ruleTemplates.map((template) => (
                <button
                  key={template.name}
                  className="p-4 bg-secondary/50 border text-left hover:bg-secondary/80 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-primary/20 flex items-center justify-center text-primary">
                      {template.icon}
                    </div>
                    <div>
                      <h4 className="font-medium">{template.name}</h4>
                      <p className="text-sm text-muted-foreground">{template.description}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Rules List */}
      <div className="space-y-3">
        {rules.map((rule) => (
          <Card key={rule.id} className={`bg-card border ${rule.enabled ? "border-primary/30" : "opacity-60"}`}>
            <CardContent className="p-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3 flex-1">
                  <div
                    className={`w-10 h-10 flex items-center justify-center shrink-0 ${rule.enabled ? "bg-primary/20 text-primary" : "bg-secondary text-muted-foreground"}`}
                  >
                    <Zap className="w-5 h-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <h3 className="font-medium">{rule.name}</h3>
                      {rule.enabled ? (
                        <Badge className="bg-green-500/20 text-green-400 border-green-500/30">Active</Badge>
                      ) : (
                        <Badge variant="secondary">Disabled</Badge>
                      )}
                    </div>

                    {/* Rule Flow Visualization */}
                    <div className="flex flex-wrap items-center gap-2 text-sm">
                      <div className="flex items-center gap-2 px-3 py-1.5 bg-secondary/50 border">
                        {rule.trigger.metricIcon}
                        <span>{rule.trigger.metric}</span>
                      </div>
                      <ArrowRight className="w-4 h-4 text-muted-foreground" />
                      <div className="px-3 py-1.5 bg-secondary/50 border">
                        {rule.condition.operator === "any" ? (
                          <span>Any value</span>
                        ) : (
                          <span>
                            {rule.condition.operator} {rule.condition.value} {rule.condition.unit}
                          </span>
                        )}
                      </div>
                      <ArrowRight className="w-4 h-4 text-muted-foreground" />
                      <div className="flex items-center gap-2 px-3 py-1.5 bg-primary/10 border border-primary/30">
                        <Check className="w-3 h-3 text-primary" />
                        <span className="text-primary">{rule.action.target}</span>
                      </div>
                    </div>

                    {/* Stats */}
                    <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
                      <span>Last triggered: {rule.lastTriggered}</span>
                      <span>•</span>
                      <span>Triggered {rule.triggerCount} times</span>
                    </div>
                  </div>
                </div>

                {/* Controls */}
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="icon" className="bg-transparent">
                    <Edit2 className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="bg-transparent text-destructive hover:text-destructive"
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                  <Switch checked={rule.enabled} onCheckedChange={() => handleToggleRule(rule.id)} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Empty State */}
      {rules.length === 0 && (
        <Card className="bg-card border">
          <CardContent className="p-8 text-center">
            <Zap className="w-12 h-12 mx-auto text-muted-foreground mb-4" />
            <h3 className="font-semibold mb-2">No Auto-Complete Rules</h3>
            <p className="text-muted-foreground mb-4">
              Create rules to automatically complete habits when health data is synced
            </p>
            <Button>
              <Plus className="w-4 h-4 mr-2" />
              Create Your First Rule
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
