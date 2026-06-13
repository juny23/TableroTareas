import { useDroppable } from '@dnd-kit/core'
import { BoardColumn, Task } from '../types'
import { TaskCard } from './TaskCard'

interface KanbanColumnProps {
  column: BoardColumn
  tasks: Task[]
  onRequestDelete: (id: string) => void
}

export function KanbanColumn({ column, tasks, onRequestDelete }: KanbanColumnProps) {
  const { setNodeRef, isOver } = useDroppable({ 
    id: column.id,
    data: {
      accepts: ['task'],
    }
  })

  return (
    <div 
      ref={setNodeRef} 
      className={`kanban-column ${isOver ? 'over' : ''}`}
    >
      <div className="column-header">
        <h3>{column.title}</h3>
        <p>{tasks.length} {tasks.length === 1 ? 'tarea' : 'tareas'}</p>
      </div>
      <div className="column-body">
        {tasks.length === 0 ? (
          <div className="empty-state">
            ✨ Arrastra tareas aquí
          </div>
        ) : (
          tasks.map((task) => (
            <TaskCard 
              key={task.id} 
              task={task} 
              onRequestDelete={onRequestDelete}
            />
          ))
        )}
      </div>
    </div>
  )
}