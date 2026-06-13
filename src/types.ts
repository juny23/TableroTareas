export type TaskStatus = string

export interface Task {
  id: string
  title: string
  description: string
  status: TaskStatus
  createdAt: string
}

export interface BoardColumn {
  id: string
  title: string
  isDefault?: boolean
}
