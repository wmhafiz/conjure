"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import {
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command"
import { Home, CheckSquare, Clock, Target, Activity, BarChart3, Settings, Plus, Zap } from "lucide-react"

interface CommandPaletteProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function CommandPalette({ open, onOpenChange }: CommandPaletteProps) {
  const router = useRouter()

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        onOpenChange(!open)
      }
    }
    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [open, onOpenChange])

  const runCommand = (command: () => void) => {
    onOpenChange(false)
    command()
  }

  return (
    <CommandDialog open={open} onOpenChange={onOpenChange}>
      <CommandInput placeholder="Type a command or search..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>

        <CommandGroup heading="Quick Actions">
          <CommandItem onSelect={() => runCommand(() => router.push("/habits/new"))}>
            <Plus className="mr-2 h-4 w-4" />
            <span>Create New Habit</span>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => router.push("/time/new"))}>
            <Clock className="mr-2 h-4 w-4" />
            <span>Start Timer</span>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => router.push("/objectives/new"))}>
            <Target className="mr-2 h-4 w-4" />
            <span>Create Objective</span>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => router.push("/measurements/new"))}>
            <Activity className="mr-2 h-4 w-4" />
            <span>Log Measurement</span>
          </CommandItem>
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Navigation">
          <CommandItem onSelect={() => runCommand(() => router.push("/"))}>
            <Home className="mr-2 h-4 w-4" />
            <span>Dashboard</span>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => router.push("/habits"))}>
            <CheckSquare className="mr-2 h-4 w-4" />
            <span>Habits</span>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => router.push("/time"))}>
            <Clock className="mr-2 h-4 w-4" />
            <span>Time Tracking</span>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => router.push("/objectives"))}>
            <Target className="mr-2 h-4 w-4" />
            <span>Objectives</span>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => router.push("/measurements"))}>
            <Activity className="mr-2 h-4 w-4" />
            <span>Measurements</span>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => router.push("/analytics"))}>
            <BarChart3 className="mr-2 h-4 w-4" />
            <span>Analytics</span>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => router.push("/rules"))}>
            <Zap className="mr-2 h-4 w-4" />
            <span>Automation Rules</span>
          </CommandItem>
          <CommandItem onSelect={() => runCommand(() => router.push("/settings"))}>
            <Settings className="mr-2 h-4 w-4" />
            <span>Settings</span>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  )
}
