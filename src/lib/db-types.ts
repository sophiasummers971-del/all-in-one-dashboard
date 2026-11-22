// Auto-generated from your database schema — do not edit by hand.
// Regenerates automatically whenever a table is created or altered.

export type TasksRow = {
  id: string
  userId: string
  title: string
  completed: number | string | null
  createdAt: string | null
}

export type UserSettingsRow = {
  userId: string
  widgets: string
  theme: string | null
  updatedAt: string | null
}
