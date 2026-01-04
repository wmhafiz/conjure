"use client"

import { useRouter } from "next/navigation"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ArrowLeft, Edit, Trash2, Target, Flame, ChevronRight } from "lucide-react"
import { cn } from "@/lib/utils"
import Link from "next/link"

interface ObjectiveDetailProps {
  id: string
}

// Mock data for a single objective
const objectiveData = {
  id: "1",
  title: "Run 500km this year",
  description: "Complete 500 kilometers of running throughout the year to improve cardiovascular health and endurance.",
  category: "Fitness",
  progress: 68,
  target: "500 km",
  current: "340 km",
  dueDate: "Dec 31, 2024",
  startDate: "Jan 1, 2024",
  daysLeft: 120,
  status: "on-track",
  priority: "high",
  linkedHabits: [
    { id: "1", name: "Morning Run", emoji: "🏃", contribution: 60, streak: 14, completed: true },
    { id: "2", name: "Evening Walk", emoji: "🚶", contribution: 40, streak: 7, completed: false },
  ],
  progressHistory: [
    { date: "Jan", value: 40 },
    { date: "Feb", value: 85 },
    { date: "Mar", value: 120 },
    { date: "Apr", value: 165 },
    { date: "May", value: 210 },
    { date: "Jun", value: 260 },
    { date: "Jul", value: 300 },
    { date: "Aug", value: 340 },
  ],
  milestones: [
    { label: "100km", achieved: true, date: "Feb 15" },
    { label: "250km", achieved: true, date: "May 20" },
    { label: "400km", achieved: false, date: "Sep 15" },
    { label: "500km", achieved: false, date: "Dec 31" },
  ],
}

export function ObjectiveDetail({ id }: ObjectiveDetailProps) {
  const router = useRouter()
  const objective = objectiveData // In real app, fetch by id

  const maxValue = 500
  const targetPace = maxValue / 365
  const currentPace = objective.progressHistory.length > 0 ? Number.parseInt(objective.current) / (8 * 30) : 0 // Simplified

  return (
    <div className="space-y-6 pb-20 md:pb-0">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div className="flex items-start gap-4">
          <Button variant="ghost" size="icon" onClick={() => router.back()} className="mt-1">
            <ArrowLeft className="w-5 h-5" />
          </Button>
          <div>
            <div className="flex items-center gap-2 mb-2">
              <Badge variant="outline" className="bg-primary/20 text-primary">
                {objective.priority}
              </Badge>
              <Badge variant="outline" className="bg-secondary/20 text-secondary">
                {objective.status.replace("-", " ")}
              </Badge>
              <Badge variant="outline">{objective.category}</Badge>
            </div>
            <h1 className="text-2xl font-bold">{objective.title}</h1>
            <p className="text-muted-foreground mt-1">{objective.description}</p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="icon" className="bg-transparent">
            <Edit className="w-4 h-4" />
          </Button>
          <Button variant="outline" size="icon" className="bg-transparent text-destructive">
            <Trash2 className="w-4 h-4" />
          </Button>
        </div>
      </div>

      {/* Progress Overview */}
      <Card className="bg-card border-border">
        <CardContent className="p-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div>
              <p className="text-sm text-muted-foreground mb-1">Progress</p>
              <p className="text-3xl font-bold">{objective.progress}%</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Current</p>
              <p className="text-3xl font-bold">{objective.current}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Target</p>
              <p className="text-3xl font-bold">{objective.target}</p>
            </div>
            <div>
              <p className="text-sm text-muted-foreground mb-1">Days Left</p>
              <p className="text-3xl font-bold">{objective.daysLeft}</p>
            </div>
          </div>

          <div className="mt-6">
            <Progress value={objective.progress} className="h-4 [&>div]:bg-secondary" />
            <div className="flex justify-between mt-2 text-sm text-muted-foreground">
              <span>{objective.startDate}</span>
              <span>{objective.dueDate}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Tabs */}
      <Tabs defaultValue="habits" className="w-full">
        <TabsList className="bg-card border border-border">
          <TabsTrigger value="habits">Linked Habits</TabsTrigger>
          <TabsTrigger value="progress">Progress Chart</TabsTrigger>
          <TabsTrigger value="milestones">Milestones</TabsTrigger>
        </TabsList>

        <TabsContent value="habits" className="mt-4 space-y-3">
          {objective.linkedHabits.map((habit) => (
            <Card key={habit.id} className="bg-card border-border">
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{habit.emoji}</span>
                    <div>
                      <p className="font-medium">{habit.name}</p>
                      <div className="flex items-center gap-3 text-sm text-muted-foreground">
                        <span>{habit.contribution}% contribution</span>
                        {habit.streak > 0 && (
                          <span className="flex items-center gap-1 text-primary">
                            <Flame className="w-3 h-3" />
                            {habit.streak} day streak
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant={habit.completed ? "default" : "outline"}>
                      {habit.completed ? "Done today" : "Pending"}
                    </Badge>
                    <Button variant="ghost" size="icon" asChild>
                      <Link href={`/habits`}>
                        <ChevronRight className="w-4 h-4" />
                      </Link>
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="progress" className="mt-4">
          <Card className="bg-card border-border">
            <CardHeader className="pb-3">
              <CardTitle className="text-lg font-semibold">Progress Over Time</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-end justify-between gap-2 h-48">
                {objective.progressHistory.map((point, index) => {
                  const heightPercentage = (point.value / maxValue) * 100
                  return (
                    <div key={index} className="flex-1 flex flex-col items-center gap-2">
                      <div className="relative w-full h-36 flex items-end">
                        <div className="w-full bg-primary" style={{ height: `${heightPercentage}%` }} />
                      </div>
                      <div className="text-center">
                        <p className="text-xs text-muted-foreground">{point.date}</p>
                        <p className="text-sm font-medium">{point.value}</p>
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Pace indicator */}
              <div className="mt-4 pt-4 border-t border-border">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground">Required pace to reach goal</p>
                    <p className="font-medium">~1.4 km/day remaining</p>
                  </div>
                  <Badge className="bg-secondary/20 text-secondary">On Track</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="milestones" className="mt-4 space-y-3">
          {objective.milestones.map((milestone, index) => (
            <div
              key={index}
              className={cn(
                "flex items-center justify-between p-4 border",
                milestone.achieved ? "bg-secondary/10 border-secondary/30" : "bg-background border-border",
              )}
            >
              <div className="flex items-center gap-3">
                <div
                  className={cn(
                    "w-8 h-8 flex items-center justify-center border-2",
                    milestone.achieved ? "bg-secondary border-secondary text-secondary-foreground" : "border-border",
                  )}
                >
                  {milestone.achieved && <Target className="w-4 h-4" />}
                </div>
                <div>
                  <p className="font-medium">{milestone.label}</p>
                  <p className="text-sm text-muted-foreground">
                    {milestone.achieved ? `Achieved ${milestone.date}` : `Target: ${milestone.date}`}
                  </p>
                </div>
              </div>
              <Badge variant={milestone.achieved ? "default" : "outline"}>
                {milestone.achieved ? "Achieved" : "Pending"}
              </Badge>
            </div>
          ))}
        </TabsContent>
      </Tabs>
    </div>
  )
}
