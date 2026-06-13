import { useState } from 'react'
import { DndContext, DragEndEvent, PointerSensor, useSensor, useSensors } from '@dnd-kit/core'
import { useKanbanStore } from './store'
import { BoardColumn, TaskStatus } from './types'
import { KanbanColumn } from './components/KanbanColumn'
import { TaskForm } from './components/TaskForm'
import { BoardSettings } from './components/BoardSettings'
import { ConfirmDialog } from './components/ConfirmDialog'
import { useLocalStorage } from './hooks/useLocalStorage'

function App() {
  const tasks = useKanbanStore((state) => state.tasks)
  const columns = useKanbanStore((state) => state.columns)
  const moveTask = useKanbanStore((state) => state.moveTask)
  const deleteTask = useKanbanStore((state) => state.deleteTask)
  const removeColumn = useKanbanStore((state) => state.removeColumn)

  const [theme, setTheme] = useLocalStorage<'light' | 'dark'>('kanban-theme', 'light')
  const [taskToDelete, setTaskToDelete] = useState<string | null>(null)
  const [columnToDelete, setColumnToDelete] = useState<BoardColumn | null>(null)
  const [showSettings, setShowSettings] = useState(false)

  const sensors = useSensors(useSensor(PointerSensor, {
    activationConstraint: {
      distance: 8,
    },
  }))

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event
    if (!over || active.id === over.id) return

    const taskId = String(active.id)
    const destinationStatus = String(over.id) as TaskStatus
    moveTask(taskId, destinationStatus)
  }

  // Aplicar tema al elemento root
  if (typeof document !== 'undefined') {
    document.documentElement.setAttribute('data-theme', theme)
  }

  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="header-content">
          <div className="header-text">
            <span className="eyebrow">
              <span className="eyebrow-dot"></span>
              Tablero de proyecto
            </span>
            <h1>Gestión moderna de tareas</h1>
            <p>Construye tu flujo de trabajo con columnas dinámicas y arrastra tareas entre estados.</p>
          </div>
          <div className="header-actions">
            <button
              type="button"
              aria-label="Ajustes del tablero"
              className={`icon-button ${showSettings ? 'active' : ''}`}
              onClick={() => setShowSettings((s) => !s)}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 15.5A3.5 3.5 0 1 0 12 8.5a3.5 3.5 0 0 0 0 7z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09a1.65 1.65 0 0 0-1-1.51 1.65 1.65 0 0 0-1.82.33l-.06.06A2 2 0 1 1 2.28 16.88l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09c.66 0 1.25-.4 1.51-1A1.65 1.65 0 0 0 3.93 6.2L3.87 6.14A2 2 0 1 1 6.7 3.31l.06.06c.5.5 1.2.65 1.82.33.74-.36 1.6-.36 2.34 0 .62.32 1.32.17 1.82-.33l.06-.06A2 2 0 1 1 17.72 6.12l-.06.06c-.5.5-.65 1.2-.33 1.82.36.74.36 1.6 0 2.34-.32.62-.17 1.32.33 1.82l.06.06A2 2 0 0 1 19.4 15z" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>

            <button
              type="button"
              aria-label={theme === 'light' ? 'Activar modo oscuro' : 'Activar modo claro'}
              className="icon-button theme-toggle-btn"
              onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
            >
              {theme === 'light' ? (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              ) : (
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="12" cy="12" r="5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M12 1v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M12 21v2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M4.22 4.22l1.42 1.42" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M18.36 18.36l1.42 1.42" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M1 12h2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M21 12h2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M4.22 19.78l1.42-1.42" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  <path d="M18.36 5.64l1.42-1.42" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              )}
            </button>
          </div>
        </div>
      </header>

      {showSettings && (
        <div className="settings-panel animate-slide-down">
          <div className="settings-panel-header">
            <h3>Configuración del tablero</h3>
            <button type="button" className="icon-button" onClick={() => setShowSettings(false)} aria-label="Cerrar ajustes">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18 6L6 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M6 6l12 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
          <BoardSettings onRemoveColumn={(column) => setColumnToDelete(column)} />
        </div>
      )}
      
      <TaskForm />

      <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
        <div className="columns-container">
          <main className="columns-grid">
            {columns.map((column) => (
              <KanbanColumn
                key={column.id}
                column={column}
                tasks={tasks.filter((task) => task.status === column.id)}
                onRequestDelete={setTaskToDelete}
              />
            ))}
          </main>
        </div>
      </DndContext>

      <ConfirmDialog
        open={Boolean(taskToDelete)}
        title="Eliminar tarea"
        description="¿Seguro que deseas eliminar esta tarea? Esta acción no se puede deshacer."
        confirmLabel="Eliminar"
        onConfirm={() => {
          if (taskToDelete) {
            deleteTask(taskToDelete)
            setTaskToDelete(null)
          }
        }}
        onClose={() => setTaskToDelete(null)}
      />

      <ConfirmDialog
        open={Boolean(columnToDelete)}
        title="Eliminar estado"
        description={
          columnToDelete
            ? `Eliminar "${columnToDelete.title}" borrará también las tareas que estén en ese estado.`
            : ''
        }
        confirmLabel="Eliminar estado"
        onConfirm={() => {
          if (columnToDelete) {
            removeColumn(columnToDelete.id)
            setColumnToDelete(null)
          }
        }}
        onClose={() => setColumnToDelete(null)}
      />
    </div>
  )
}

export default App