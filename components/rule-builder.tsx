"use client"

import { useState } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { cn } from "@/lib/utils"
import { ChevronRight, Plus } from "lucide-react"

interface RuleBuilderProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

const triggers = [
  { id: "strava", name: "Strava Activity", emoji: "🏃", type: "integration" },
  { id: "apple_health", name: "Apple Health", emoji: "🍎", type: "integration" },
  { id: "withings", name: "Withings Scale", emoji: "⚖️", type: "integration" },
  { id: "habit_complete", name: "Habit Completed", emoji: "✅", type: "habit" },
  { id: "streak_milestone", name: "Streak Milestone", emoji: "🔥", type: "habit" },
  { id: "time", name: "Scheduled Time", emoji: "⏰", type: "schedule" },
]

const actions = [
  { id: "complete_habit", name: "Complete Habit", emoji: "✅" },
  { id: "log_measurement", name: "Log Measurement", emoji: "📊" },
  { id: "send_notification", name: "Send Notification", emoji: "🔔" },
  { id: "update_objective", name: "Update Objective", emoji: "🎯" },
]

const habits = [
  { id: "1", name: "Exercise", emoji: "💪" },
  { id: "2", name: "Meditation", emoji: "🧘" },
  { id: "3", name: "Sleep", emoji: "😴" },
  { id: "4", name: "Reading", emoji: "📚" },
]

export function RuleBuilder({ open, onOpenChange }: RuleBuilderProps) {
  const [step, setStep] = useState(1)
  const [ruleName, setRuleName] = useState("")
  const [selectedTrigger, setSelectedTrigger] = useState("")
  const [selectedAction, setSelectedAction] = useState("")
  const [selectedTarget, setSelectedTarget] = useState("")
  const [condition, setCondition] = useState("")

  const resetForm = () => {
    setStep(1)
    setRuleName("")
    setSelectedTrigger("")
    setSelectedAction("")
    setSelectedTarget("")
    setCondition("")
  }

  const handleClose = () => {
    resetForm()
    onOpenChange(false)
  }

  const handleCreate = () => {
    // In real app, save rule
    handleClose()
  }

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>Create Automation Rule</DialogTitle>
        </DialogHeader>

        <div className="space-y-6 mt-4">
          {/* Progress Steps */}
          <div className="flex items-center justify-between">
            {[1, 2, 3, 4].map((s) => (
              <div key={s} className="flex items-center">
                <div
                  className={cn(
                    "w-8 h-8 flex items-center justify-center border-2 text-sm font-medium",
                    step >= s
                      ? "bg-primary border-primary text-primary-foreground"
                      : "border-border text-muted-foreground",
                  )}
                >
                  {s}
                </div>
                {s < 4 && <div className={cn("w-12 h-0.5", step > s ? "bg-primary" : "bg-border")} />}
              </div>
            ))}
          </div>

          {/* Step 1: Name */}
          {step === 1 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="ruleName">Rule Name</Label>
                <Input
                  id="ruleName"
                  placeholder="e.g., Auto-complete Exercise from Strava"
                  value={ruleName}
                  onChange={(e) => setRuleName(e.target.value)}
                />
              </div>
              <Button onClick={() => setStep(2)} className="w-full" disabled={!ruleName}>
                Next: Select Trigger
              </Button>
            </div>
          )}

          {/* Step 2: Trigger */}
          {step === 2 && (
            <div className="space-y-4">
              <Label>When this happens:</Label>
              <div className="grid grid-cols-2 gap-3">
                {triggers.map((trigger) => (
                  <button
                    key={trigger.id}
                    type="button"
                    onClick={() => setSelectedTrigger(trigger.id)}
                    className={cn(
                      "p-3 border text-left transition-colors",
                      selectedTrigger === trigger.id
                        ? "bg-primary/10 border-primary"
                        : "bg-background border-border hover:bg-muted",
                    )}
                  >
                    <span className="text-xl mr-2">{trigger.emoji}</span>
                    <span className="text-sm font-medium">{trigger.name}</span>
                  </button>
                ))}
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setStep(1)} className="flex-1 bg-transparent">
                  Back
                </Button>
                <Button onClick={() => setStep(3)} className="flex-1" disabled={!selectedTrigger}>
                  Next: Add Condition
                </Button>
              </div>
            </div>
          )}

          {/* Step 3: Condition */}
          {step === 3 && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="condition">Condition (optional)</Label>
                <Input
                  id="condition"
                  placeholder="e.g., Activity type = Run AND Distance > 1km"
                  value={condition}
                  onChange={(e) => setCondition(e.target.value)}
                />
                <p className="text-xs text-muted-foreground">Leave empty to trigger on any event</p>
              </div>
              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setStep(2)} className="flex-1 bg-transparent">
                  Back
                </Button>
                <Button onClick={() => setStep(4)} className="flex-1">
                  Next: Select Action
                </Button>
              </div>
            </div>
          )}

          {/* Step 4: Action */}
          {step === 4 && (
            <div className="space-y-4">
              <div className="space-y-3">
                <Label>Then do this:</Label>
                <Select value={selectedAction} onValueChange={setSelectedAction}>
                  <SelectTrigger className="bg-transparent">
                    <SelectValue placeholder="Select action" />
                  </SelectTrigger>
                  <SelectContent>
                    {actions.map((action) => (
                      <SelectItem key={action.id} value={action.id}>
                        {action.emoji} {action.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              {selectedAction && (
                <div className="space-y-3">
                  <Label>Target:</Label>
                  <Select value={selectedTarget} onValueChange={setSelectedTarget}>
                    <SelectTrigger className="bg-transparent">
                      <SelectValue placeholder="Select target" />
                    </SelectTrigger>
                    <SelectContent>
                      {habits.map((habit) => (
                        <SelectItem key={habit.id} value={habit.id}>
                          {habit.emoji} {habit.name}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              )}

              {/* Preview */}
              {selectedTrigger && selectedAction && selectedTarget && (
                <div className="p-4 bg-background border border-border">
                  <p className="text-sm text-muted-foreground mb-2">Rule Preview:</p>
                  <div className="flex items-center gap-2 flex-wrap text-sm">
                    <span className="px-2 py-1 bg-muted">{triggers.find((t) => t.id === selectedTrigger)?.emoji}</span>
                    <ChevronRight className="w-4 h-4 text-muted-foreground" />
                    {condition && (
                      <>
                        <span className="px-2 py-1 bg-muted text-muted-foreground">{condition}</span>
                        <ChevronRight className="w-4 h-4 text-muted-foreground" />
                      </>
                    )}
                    <span className="px-2 py-1 bg-secondary/20">
                      {actions.find((a) => a.id === selectedAction)?.emoji}{" "}
                      {habits.find((h) => h.id === selectedTarget)?.name}
                    </span>
                  </div>
                </div>
              )}

              <div className="flex gap-2">
                <Button variant="outline" onClick={() => setStep(3)} className="flex-1 bg-transparent">
                  Back
                </Button>
                <Button onClick={handleCreate} className="flex-1" disabled={!selectedAction || !selectedTarget}>
                  <Plus className="w-4 h-4 mr-2" />
                  Create Rule
                </Button>
              </div>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  )
}
