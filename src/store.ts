import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import { BoardColumn, Task, TaskStatus } from './types'
import { loadJSON, saveJSON } from './utils/storage'

const STORAGE_KEY = 'kanban-state'

const DEFAULT_COLUMNS: BoardColumn[] = [
  { id: 'todo', title: 'Por hacer', isDefault: true },
  { id: 'in-progress', title: 'En progreso', isDefault: true },
  { id: 'done', title: 'Hecho', isDefault: true },
]

interface SavedState {
  columns: BoardColumn[]
  tasks: Task[]
}

interface KanbanState {
  columns: BoardColumn[]
  tasks: Task[]
  addColumn: (title: string) => void
  removeColumn: (columnId: string) => void
  addTask: (task: Omit<Task, 'id' | 'createdAt'>) => void
  updateTask: (id: string, fields: Partial<Omit<Task, 'id' | 'createdAt'>>) => void
  moveTask: (id: string, status: TaskStatus) => void
  deleteTask: (id: string) => void
}

const loadInitialState = (): SavedState => {
  const saved = loadJSON<Partial<SavedState> | null>(STORAGE_KEY, null)
  return {
    columns: saved?.columns && saved.columns.length > 0 ? saved.columns : DEFAULT_COLUMNS,
    tasks: saved?.tasks ?? [],
  }
}

const saveState = (nextState: SavedState) => {
  saveJSON(STORAGE_KEY, nextState)
}

export const useKanbanStore = create<KanbanState>()(
  devtools((set, get) => {
    const initialState = loadInitialState()

    return {
      columns: initialState.columns,
      tasks: initialState.tasks,
      addColumn: (title) => {
        const nextColumns = [
          ...get().columns,
          {
            id: `custom-${crypto.randomUUID()}`,
            title,
          },
        ]
        saveState({ columns: nextColumns, tasks: get().tasks })
        set({ columns: nextColumns })
      },
      removeColumn: (columnId) => {
        const nextColumns = get().columns.filter((column) => column.id !== columnId)
        const nextTasks = get().tasks.filter((task) => task.status !== columnId)
        saveState({ columns: nextColumns, tasks: nextTasks })
        set({ columns: nextColumns, tasks: nextTasks })
      },
      addTask: (task) => {
        const newTask: Task = {
          ...task,
          id: crypto.randomUUID(),
          createdAt: new Date().toISOString(),
        }
        const nextTasks = [...get().tasks, newTask]
        saveState({ columns: get().columns, tasks: nextTasks })
        set({ tasks: nextTasks })
      },
      updateTask: (id, fields) => {
        const nextTasks = get().tasks.map((task) =>
          task.id === id ? { ...task, ...fields } : task,
        )
        saveState({ columns: get().columns, tasks: nextTasks })
        set({ tasks: nextTasks })
      },
      moveTask: (id, status) => {
        const nextTasks = get().tasks.map((task) =>
          task.id === id ? { ...task, status } : task,
        )
        saveState({ columns: get().columns, tasks: nextTasks })
        set({ tasks: nextTasks })
      },
      deleteTask: (id) => {
        const nextTasks = get().tasks.filter((task) => task.id !== id)
        saveState({ columns: get().columns, tasks: nextTasks })
        set({ tasks: nextTasks })
      },
    }
  }))

