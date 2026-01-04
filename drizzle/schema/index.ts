import { users } from "./users"
import { habits, habitCategories, habitTags } from "./habits"
import { habitCompletions, habitStreaks } from "./habit-completions"

export const schema = {
  users,
  habits,
  habitCategories,
  habitTags,
  habitCompletions,
  habitStreaks,
}

export * from "./users"
export * from "./habits"
export * from "./habit-completions"
