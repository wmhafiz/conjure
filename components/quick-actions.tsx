"use client"

import { Button } from "@/components/ui/button"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { Plus, CheckSquare, Clock, Target, Activity } from "lucide-react"
import Link from "next/link"

export function QuickActions() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button className="gap-2">
          <Plus className="w-4 h-4" />
          <span className="hidden sm:inline">Quick Add</span>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-48">
        <DropdownMenuItem asChild>
          <Link href="/habits/new" className="flex items-center gap-2">
            <CheckSquare className="w-4 h-4" />
            New Habit
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/time/new" className="flex items-center gap-2">
            <Clock className="w-4 h-4" />
            Start Timer
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/objectives/new" className="flex items-center gap-2">
            <Target className="w-4 h-4" />
            New Objective
          </Link>
        </DropdownMenuItem>
        <DropdownMenuItem asChild>
          <Link href="/measurements/new" className="flex items-center gap-2">
            <Activity className="w-4 h-4" />
            Log Measurement
          </Link>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
