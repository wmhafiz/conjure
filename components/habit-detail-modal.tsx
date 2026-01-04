"use client"

import { useTransition } from "react"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Flame, Calendar, TrendingUp, Award, Bell, Edit, Trash2, Check, Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"
import { completeHabit, uncompleteHabit, getHabitCalendarData, getHabitStatistics } from "@/actions/completions"
import { archiveHabit, deleteHabit } from "@/actions/habits"
import type { CompletionType } from "@/drizzle/schema/habits"
import { format } from "date-fns"

interface HabitDisplay {
  id: string
  name: string
  description: string | null
  emoji: string
  category: string | null
  completionType: CompletionType
  todayCompleted: boolean
  todayValue: number | null
  targetValue: number | null
  unit: string | null
  tags: string[]
  currentStreak?: number
  bestStreak?: number
}

interface HabitDetailModalProps {
  habit: HabitDisplay | null
  onClose: () => void
  onUpdate?: () => void
}

export function HabitDetailModal({ habit, onClose, onUpdate }: HabitDetailModalProps) {
  const [isPending, startTransition] = useTransition()

  if (!habit) return null

  const handleToggleComplete = () => {
    startTransition(async () => {
      try {
        if (habit.todayCompleted) {
          await uncompleteHabit(habit.id)
        } else {
          await completeHabit(habit.id)
        }
        onUpdate?.()
        onClose()
      } catch (error) {
        console.error("Failed to toggle habit:", error)
      }
    })
  }

  const handleArchive = () => {
    startTransition(async () => {
      try {
        await archiveHabit(habit.id)
        onUpdate?.()
        onClose()
      } catch (error) {
        console.error("Failed to archive habit:", error)
      }
    })
  }

  const handleDelete = () => {
    if (!confirm("Are you sure you want to delete this habit? This cannot be undone.")) {
      return
    }
    startTransition(async () => {
      try {
        await deleteHabit(habit.id)
        onUpdate?.()
        onClose()
      } catch (error) {
        console.error("Failed to delete habit:", error)
      }
    })
  }

  return (
    <Dialog open={!!habit} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3">
            <span className="text-3xl">{habit.emoji}</span>
            <div>
              <p className="text-xl font-bold">{habit.name}</p>
              {habit.description && (
                <p className="text-sm font-normal text-muted-foreground">{habit.description}</p>
              )}
            </div>
          </DialogTitle>
        </DialogHeader>

        <Tabs defaultValue="overview" className="mt-4">
          <TabsList className="bg-card border border-border">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="history">History</TabsTrigger>
            <TabsTrigger value="streaks">Streaks</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="mt-4 space-y-4">
            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-3">
              <div className="bg-background border border-border p-3 text-center">
                <Flame className="w-5 h-5 mx-auto text-primary mb-1" />
                <p className="text-2xl font-bold">{habit.currentStreak ?? 0}</p>
                <p className="text-xs text-muted-foreground">Current Streak</p>
              </div>
              <div className="bg-background border border-border p-3 text-center">
                <Award className="w-5 h-5 mx-auto text-chart-4 mb-1" />
                <p className="text-2xl font-bold">{habit.bestStreak ?? 0}</p>
                <p className="text-xs text-muted-foreground">Best Streak</p>
              </div>
              <div className="bg-background border border-border p-3 text-center">
                <TrendingUp className="w-5 h-5 mx-auto text-secondary mb-1" />
                <p className="text-2xl font-bold">-</p>
                <p className="text-xs text-muted-foreground">Completion Rate</p>
              </div>
            </div>

            {/* Progress (for non-binary habits) */}
            {habit.completionType !== "binary" &&
              habit.completionType !== "text" &&
              habit.targetValue && (
              <div className="bg-background border border-border p-4">
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">Today's Progress</span>
                  <span className="text-sm text-muted-foreground">
                    {habit.todayValue || 0}/{habit.targetValue} {habit.unit || ""}
                  </span>
                </div>
                <Progress value={((habit.todayValue || 0) / habit.targetValue) * 100} className="h-2" />
              </div>
            )}

            {/* Details */}
            <div className="bg-background border border-border p-4 space-y-3">
              {habit.category && (
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Category</span>
                  <Badge variant="outline">{habit.category}</Badge>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Type</span>
                <span className="text-sm capitalize">{habit.completionType}</span>
              </div>
              {habit.targetValue && (
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Target</span>
                  <span className="text-sm">
                    {habit.targetValue} {habit.unit || ""}
                  </span>
                </div>
              )}
              {habit.tags && habit.tags.length > 0 && (
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">Tags</span>
                  <div className="flex gap-1">
                    {habit.tags.map((tag) => (
                      <Badge key={tag} variant="secondary" className="text-xs">
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Actions */}
            <div className="flex gap-2">
              {habit.completionType !== "text" && (
                <Button
                  className="flex-1 gap-2"
                  onClick={handleToggleComplete}
                  disabled={isPending}
                >
                  {isPending ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Check className="w-4 h-4" />
                  )}
                  {habit.todayCompleted ? "Completed" : "Mark Complete"}
                </Button>
              )}
              <Button variant="outline" size="icon" className="bg-transparent">
                <Bell className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="icon" className="bg-transparent">
                <Edit className="w-4 h-4" />
              </Button>
              <Button
                variant="outline"
                size="icon"
                className="bg-transparent text-destructive"
                onClick={handleDelete}
                disabled={isPending}
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="history" className="mt-4">
            <div className="text-center py-8 text-muted-foreground">
              <Calendar className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p>History coming soon</p>
            </div>
          </TabsContent>

          <TabsContent value="streaks" className="mt-4">
            <div className="text-center py-8 text-muted-foreground">
              <Flame className="w-8 h-8 mx-auto mb-2 opacity-50" />
              <p>Detailed streak history coming soon</p>
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  )
}
