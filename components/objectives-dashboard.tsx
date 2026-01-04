"use client"

import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Target, TrendingUp, TrendingDown, Minus, Calendar, Flame } from "lucide-react"
import { cn } from "@/lib/utils"

interface Objective {
  id: string
  title: string
  description: string
  category: string
  progress: number
  target: string
  current: string
  dueDate: string
  daysLeft: number
  status: "not-started" | "in-progress" | "on-track" | "off-track" | "completed"
  trend: "up" | "down" | "neutral"
  linkedHabits: { name: string; emoji: string; contribution: number }[]
  priority: "high" | "medium" | "low"
}

const mockObjectives: Objective[] = [
  {
    id: "1",
    title: "Run 500km this year",
    description: "Complete 500 kilometers of running throughout the year",
    category: "Fitness",
    progress: 68,
    target: "500 km",
    current: "340 km",
    dueDate: "Dec 31, 2024",
    daysLeft: 120,
    status: "on-track",
    trend: "up",
    linkedHabits: [
      { name: "Morning Run", emoji: "🏃", contribution: 60 },
      { name: "Evening Walk", emoji: "🚶", contribution: 40 },
    ],
    priority: "high",
  },
  {
    id: "2",
    title: "Read 24 books",
    description: "Read two books per month",
    category: "Learning",
    progress: 45,
    target: "24 books",
    current: "11 books",
    dueDate: "Dec 31, 2024",
    daysLeft: 120,
    status: "off-track",
    trend: "down",
    linkedHabits: [{ name: "Read 30 min", emoji: "📚", contribution: 100 }],
    priority: "medium",
  },
  {
    id: "3",
    title: "Learn Spanish B1",
    description: "Reach B1 proficiency in Spanish",
    category: "Learning",
    progress: 30,
    target: "B1 Level",
    current: "A2 Level",
    dueDate: "Jun 30, 2024",
    daysLeft: 180,
    status: "in-progress",
    trend: "neutral",
    linkedHabits: [
      { name: "Duolingo", emoji: "🦉", contribution: 50 },
      { name: "Spanish Podcast", emoji: "🎧", contribution: 50 },
    ],
    priority: "medium",
  },
  {
    id: "4",
    title: "Save $10,000",
    description: "Build emergency fund savings",
    category: "Finance",
    progress: 82,
    target: "$10,000",
    current: "$8,200",
    dueDate: "Mar 31, 2024",
    daysLeft: 90,
    status: "on-track",
    trend: "up",
    linkedHabits: [{ name: "Track Expenses", emoji: "💰", contribution: 100 }],
    priority: "high",
  },
]

const getTrendIcon = (trend: string) => {
  switch (trend) {
    case "up":
      return <TrendingUp className="w-4 h-4 text-secondary" />
    case "down":
      return <TrendingDown className="w-4 h-4 text-destructive" />
    default:
      return <Minus className="w-4 h-4 text-muted-foreground" />
  }
}

const getStatusColor = (status: string) => {
  switch (status) {
    case "completed":
      return "bg-secondary text-secondary-foreground"
    case "on-track":
      return "bg-secondary/20 text-secondary"
    case "off-track":
      return "bg-destructive/20 text-destructive"
    case "in-progress":
      return "bg-accent/20 text-accent"
    default:
      return "bg-muted text-muted-foreground"
  }
}

const getPriorityColor = (priority: string) => {
  switch (priority) {
    case "high":
      return "bg-primary/20 text-primary"
    case "medium":
      return "bg-chart-4/20 text-chart-4"
    default:
      return "bg-muted text-muted-foreground"
  }
}

export function ObjectivesDashboard() {
  // Summary stats
  const totalObjectives = mockObjectives.length
  const onTrack = mockObjectives.filter((o) => o.status === "on-track" || o.status === "completed").length
  const avgProgress = Math.round(mockObjectives.reduce((sum, o) => sum + o.progress, 0) / totalObjectives)

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Total Objectives</p>
                <p className="text-2xl font-bold">{totalObjectives}</p>
              </div>
              <div className="p-2 bg-accent/10">
                <Target className="w-5 h-5 text-accent" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">On Track</p>
                <p className="text-2xl font-bold">
                  {onTrack}/{totalObjectives}
                </p>
              </div>
              <div className="p-2 bg-secondary/10">
                <TrendingUp className="w-5 h-5 text-secondary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Avg Progress</p>
                <p className="text-2xl font-bold">{avgProgress}%</p>
              </div>
              <div className="p-2 bg-primary/10">
                <Flame className="w-5 h-5 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="bg-card border-border">
          <CardContent className="p-4">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Due Soon</p>
                <p className="text-2xl font-bold">{mockObjectives.filter((o) => o.daysLeft < 100).length}</p>
              </div>
              <div className="p-2 bg-chart-4/10">
                <Calendar className="w-5 h-5 text-chart-4" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Objectives Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {mockObjectives.map((objective) => (
          <Link key={objective.id} href={`/objectives/${objective.id}`}>
            <Card className="bg-card border-border hover:border-muted-foreground transition-colors cursor-pointer h-full">
              <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Badge variant="outline" className={getPriorityColor(objective.priority)}>
                        {objective.priority}
                      </Badge>
                      <Badge variant="outline" className={getStatusColor(objective.status)}>
                        {objective.status.replace("-", " ")}
                      </Badge>
                    </div>
                    <CardTitle className="text-lg font-semibold">{objective.title}</CardTitle>
                    <p className="text-sm text-muted-foreground mt-1">{objective.description}</p>
                  </div>
                  {getTrendIcon(objective.trend)}
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Progress */}
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-sm font-medium">Progress</span>
                    <span className="text-sm text-muted-foreground">
                      {objective.current} / {objective.target}
                    </span>
                  </div>
                  <Progress
                    value={objective.progress}
                    className={cn(
                      "h-2",
                      objective.status === "on-track" && "[&>div]:bg-secondary",
                      objective.status === "off-track" && "[&>div]:bg-destructive",
                    )}
                  />
                  <div className="flex justify-between mt-1">
                    <span className="text-xs text-muted-foreground">{objective.progress}% complete</span>
                    <span className="text-xs text-muted-foreground">{objective.daysLeft} days left</span>
                  </div>
                </div>

                {/* Linked Habits */}
                <div>
                  <p className="text-xs text-muted-foreground mb-2">Linked Habits</p>
                  <div className="flex flex-wrap gap-2">
                    {objective.linkedHabits.map((habit, index) => (
                      <div key={index} className="flex items-center gap-1 px-2 py-1 bg-background border border-border">
                        <span>{habit.emoji}</span>
                        <span className="text-xs">{habit.name}</span>
                        <span className="text-xs text-muted-foreground">({habit.contribution}%)</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Due Date */}
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Calendar className="w-4 h-4" />
                  <span>Due: {objective.dueDate}</span>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>
    </div>
  )
}
