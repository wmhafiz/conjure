"use client"

import { useState, useEffect, useRef } from "react"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Play, Pause, Square, Clock } from "lucide-react"
import { cn } from "@/lib/utils"

interface ActiveTimerProps {
  isActive: boolean
  onToggle: () => void
}

const projects = [
  { id: "1", name: "Deep Work", color: "bg-primary" },
  { id: "2", name: "Exercise", color: "bg-secondary" },
  { id: "3", name: "Reading", color: "bg-accent" },
  { id: "4", name: "Learning", color: "bg-chart-4" },
]

const habits = [
  { id: "1", name: "Morning Meditation", emoji: "🧘" },
  { id: "2", name: "Exercise", emoji: "💪" },
  { id: "3", name: "Read", emoji: "📚" },
  { id: "4", name: "Journal", emoji: "✍️" },
]

export function ActiveTimer({ isActive, onToggle }: ActiveTimerProps) {
  const [seconds, setSeconds] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const [description, setDescription] = useState("")
  const [selectedProject, setSelectedProject] = useState("")
  const [selectedHabit, setSelectedHabit] = useState("")
  const intervalRef = useRef<NodeJS.Timeout | null>(null)

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setSeconds((s) => s + 1)
      }, 1000)
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current)
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current)
    }
  }, [isRunning])

  const formatTime = (totalSeconds: number) => {
    const hours = Math.floor(totalSeconds / 3600)
    const minutes = Math.floor((totalSeconds % 3600) / 60)
    const secs = totalSeconds % 60

    return `${hours.toString().padStart(2, "0")}:${minutes.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`
  }

  const handleStart = () => {
    setIsRunning(true)
    onToggle()
  }

  const handlePause = () => {
    setIsRunning(false)
  }

  const handleStop = () => {
    setIsRunning(false)
    setSeconds(0)
    setDescription("")
    setSelectedProject("")
    setSelectedHabit("")
    if (isActive) onToggle()
  }

  const selectedProjectData = projects.find((p) => p.id === selectedProject)

  return (
    <Card className={cn("bg-card border-border transition-colors", isRunning && "border-primary bg-primary/5")}>
      <CardContent className="p-6">
        <div className="flex flex-col lg:flex-row lg:items-center gap-4">
          {/* Timer Display */}
          <div className="flex items-center gap-4">
            <div
              className={cn(
                "w-12 h-12 flex items-center justify-center border-2",
                isRunning ? "border-primary bg-primary/10" : "border-border bg-background",
                selectedProjectData?.color && isRunning && selectedProjectData.color,
              )}
            >
              <Clock className={cn("w-6 h-6", isRunning && "text-primary-foreground")} />
            </div>
            <div className="font-mono text-4xl font-bold tracking-tight">{formatTime(seconds)}</div>
          </div>

          {/* Description Input */}
          <div className="flex-1">
            <Input
              placeholder="What are you working on?"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="text-lg"
            />
          </div>

          {/* Project & Habit Selectors */}
          <div className="flex gap-2">
            <Select value={selectedProject} onValueChange={setSelectedProject}>
              <SelectTrigger className="w-40 bg-transparent">
                <SelectValue placeholder="Project" />
              </SelectTrigger>
              <SelectContent>
                {projects.map((project) => (
                  <SelectItem key={project.id} value={project.id}>
                    <div className="flex items-center gap-2">
                      <div className={cn("w-3 h-3", project.color)} />
                      {project.name}
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={selectedHabit} onValueChange={setSelectedHabit}>
              <SelectTrigger className="w-40 bg-transparent">
                <SelectValue placeholder="Link Habit" />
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

          {/* Control Buttons */}
          <div className="flex gap-2">
            {!isRunning ? (
              <Button onClick={handleStart} className="gap-2 px-6">
                <Play className="w-4 h-4" />
                Start
              </Button>
            ) : (
              <>
                <Button onClick={handlePause} variant="outline" className="gap-2 bg-transparent">
                  <Pause className="w-4 h-4" />
                  Pause
                </Button>
                <Button onClick={handleStop} variant="destructive" className="gap-2">
                  <Square className="w-4 h-4" />
                  Stop
                </Button>
              </>
            )}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
