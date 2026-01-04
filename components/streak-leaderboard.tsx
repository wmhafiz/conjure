"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Flame, Trophy, Medal } from "lucide-react"

const streakData = [
  { name: "Morning Meditation", emoji: "🧘", streak: 45, rank: 1 },
  { name: "Read 30 minutes", emoji: "📚", streak: 21, rank: 2 },
  { name: "Morning Meditation", emoji: "🧘", streak: 14, rank: 3 },
  { name: "Journal", emoji: "✍️", streak: 10, rank: 4 },
  { name: "Exercise", emoji: "💪", streak: 7, rank: 5 },
]

const getRankIcon = (rank: number) => {
  switch (rank) {
    case 1:
      return <Trophy className="w-4 h-4 text-chart-4" />
    case 2:
      return <Medal className="w-4 h-4 text-muted-foreground" />
    case 3:
      return <Medal className="w-4 h-4 text-primary" />
    default:
      return <span className="text-xs text-muted-foreground w-4 text-center">{rank}</span>
  }
}

export function StreakLeaderboard() {
  return (
    <Card className="bg-card border-border h-full">
      <CardHeader className="pb-3">
        <CardTitle className="text-lg font-semibold flex items-center gap-2">
          <Flame className="w-5 h-5 text-primary" />
          Top Streaks
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {streakData.map((item, index) => (
          <div key={index} className="flex items-center justify-between p-2 bg-background border border-border">
            <div className="flex items-center gap-3">
              <div className="w-6 flex justify-center">{getRankIcon(item.rank)}</div>
              <span className="text-lg">{item.emoji}</span>
              <span className="text-sm font-medium truncate max-w-[120px]">{item.name}</span>
            </div>
            <div className="flex items-center gap-1 text-primary font-bold">
              <Flame className="w-4 h-4" />
              <span>{item.streak}</span>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}
