import { useDraggable } from '@dnd-kit/core'
import { CSS } from '@dnd-kit/utilities'
import { Task } from '../types'

interface TaskCardProps {
  task: Task
  onRequestDelete?: (id: string) => void
}

export function TaskCard({ task, onRequestDelete }: TaskCardProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id: task.id,
  })

  const style = {
    transform: CSS.Translate.toString(transform),
    opacity: isDragging ? 0.5 : 1,
    transition: 'transform 0.2s ease',
  }

  const handleDelete = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (onRequestDelete) {
      onRequestDelete(task.id)
    }
  }

  return (
    <article
      ref={setNodeRef}
      style={style}
      className="task-card"
      {...listeners}
      {...attributes}
    >
      <div className="task-card-content">
        <strong>{task.title}</strong>
        <p>{task.description || 'Sin descripción'}</p>
      </div>
      <button
        className="delete-button"
        onClick={handleDelete}
        aria-label={`Eliminar tarea: ${task.title}`}
      >
        Eliminar
      </button>
    </article>
  )
}