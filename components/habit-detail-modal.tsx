"use client"

import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Flame, Calendar, TrendingUp, Award, Bell, Edit, Trash2, Check } from "lucide-react"
import { cn } from "@/lib/utils"

interface Habit {
  id: string
  name: string
  description: string
  emoji: string
  category: string
  type: "binary" | "numeric" | "duration" | "counter" | "progress"
  completed: boolean
  streak: number
  bestStreak: number
  target?: number
  current?: number
  unit?: string
  frequency: string
  tags: string[]
  createdAt: string
}

interface HabitDetailModalProps {
  habit: Habit | null
  onClose: () => void
}

// Mock history data
const mockHistory = [
  { date: "2024-01-14", completed: true },
  { date: "2024-01-13", completed: true },
  { date: "2024-01-12", completed: true },
  { date: "2024-01-11", completed: false },
  { date: "2024-01-10", completed: true },
  { date: "2024-01-09", completed: true },
  { date: "2024-01-08", completed: true },
]

const streakHistory = [
  { period: "Current", days: 14, startDate: "Jan 1", endDate: "Jan 14" },
  { period: "Best", days: 45, startDate: "Oct 15", endDate: "Nov 29" },
  { period: "2nd Best", days: 30, startDate: "Aug 1", endDate: "Aug 30" },
  { period: "3rd Best", days: 21, startDate: "May 10", endDate: "May 31" },
]

export function HabitDetailModal({ habit, onClose }: HabitDetailModalProps) {
  if (!habit) return null

  const completionRate = 85 // Mock data

  return (
    <Dialog open={!!habit} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-3">
            <span className="text-3xl">{habit.emoji}</span>
            <div>
              <p className="text-xl font-bold">{habit.name}</p>
              <p className="text-sm font-normal text-muted-foreground">{habit.description}</p>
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
                <p className="text-2xl font-bold">{habit.streak}</p>
                <p className="text-xs text-muted-foreground">Current Streak</p>
              </div>
              <div className="bg-background border border-border p-3 text-center">
                <Award className="w-5 h-5 mx-auto text-chart-4 mb-1" />
                <p className="text-2xl font-bold">{habit.bestStreak}</p>
                <p className="text-xs text-muted-foreground">Best Streak</p>
              </div>
              <div className="bg-background border border-border p-3 text-center">
                <TrendingUp className="w-5 h-5 mx-auto text-secondary mb-1" />
                <p className="text-2xl font-bold">{completionRate}%</p>
                <p className="text-xs text-muted-foreground">Completion Rate</p>
              </div>
            </div>

            {/* Progress (for non-binary habits) */}
            {habit.type !== "binary" && habit.target && (
              <div className="bg-background border border-border p-4">
                <div className="flex justify-between mb-2">
                  <span className="text-sm font-medium">Today's Progress</span>
                  <span className="text-sm text-muted-foreground">
                    {habit.current}/{habit.target} {habit.unit}
                  </span>
                </div>
                <Progress value={((habit.current || 0) / habit.target) * 100} className="h-2" />
              </div>
            )}

            {/* Details */}
            <div className="bg-background border border-border p-4 space-y-3">
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Category</span>
                <Badge variant="outline">{habit.category}</Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Frequency</span>
                <span className="text-sm">{habit.frequency}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Type</span>
                <span className="text-sm capitalize">{habit.type}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-sm text-muted-foreground">Created</span>
                <span className="text-sm">{habit.createdAt}</span>
              </div>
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
            </div>

            {/* Actions */}
            <div className="flex gap-2">
              <Button className="flex-1 gap-2">
                <Check className="w-4 h-4" />
                {habit.completed ? "Completed" : "Mark Complete"}
              </Button>
              <Button variant="outline" size="icon" className="bg-transparent">
                <Bell className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="icon" className="bg-transparent">
                <Edit className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="icon" className="bg-transparent text-destructive">
                <Trash2 className="w-4 h-4" />
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="history" className="mt-4">
            <div className="space-y-2">
              {mockHistory.map((entry, index) => (
                <div
                  key={index}
                  className={cn(
                    "flex items-center justify-between p-3 border",
                    entry.completed ? "bg-secondary/10 border-secondary/30" : "bg-background border-border",
                  )}
                >
                  <div className="flex items-center gap-3">
                    <Calendar className="w-4 h-4 text-muted-foreground" />
                    <span className="text-sm">{entry.date}</span>
                  </div>
                  <Badge variant={entry.completed ? "default" : "outline"}>
                    {entry.completed ? "Completed" : "Missed"}
                  </Badge>
                </div>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="streaks" className="mt-4">
            <div className="space-y-3">
              {streakHistory.map((streak, index) => (
                <div
                  key={index}
                  className={cn(
                    "flex items-center justify-between p-4 border",
                    index === 0 ? "bg-primary/10 border-primary/30" : "bg-background border-border",
                  )}
                >
                  <div>
                    <p className="font-medium">{streak.period}</p>
                    <p className="text-sm text-muted-foreground">
                      {streak.startDate} - {streak.endDate}
                    </p>
                  </div>
                  <div className="flex items-center gap-2 text-primary">
                    <Flame className="w-5 h-5" />
                    <span className="text-xl font-bold">{streak.days}</span>
                    <span className="text-sm text-muted-foreground">days</span>
                  </div>
                </div>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  )
}
