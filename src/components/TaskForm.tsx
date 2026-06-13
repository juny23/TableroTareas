import { FormEvent, useEffect, useState } from 'react'
import { useKanbanStore } from '../store'

export function TaskForm() {
  const addTask = useKanbanStore((state) => state.addTask)
  const columns = useKanbanStore((state) => state.columns)

  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [status, setStatus] = useState(columns[0]?.id ?? '')

  useEffect(() => {
    if (!columns.some((column) => column.id === status)) {
      setStatus(columns[0]?.id ?? '')
    }
  }, [columns, status])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!title.trim() || !status) return

    addTask({
      title: title.trim(),
      description: description.trim(),
      status,
    })

    setTitle('')
    setDescription('')
  }

  return (
    <section className="task-form">
      <div className="form-header">
        <h2>Crear nueva tarea</h2>
        <p>Agrega tareas a tu tablero y ubícalas en el estado adecuado.</p>
      </div>
      <form onSubmit={handleSubmit}>
        <label>
          Título
          <input
            type="text"
            value={title}
            onChange={(event) => setTitle(event.target.value)}
            placeholder="Nombre de la tarea"
          />
        </label>

        <label>
          Descripción
          <textarea
            value={description}
            onChange={(event) => setDescription(event.target.value)}
            placeholder="Descripción breve"
          />
        </label>

        <label>
          Estado inicial
          <select value={status} onChange={(event) => setStatus(event.target.value)}>
            {columns.map((column) => (
              <option key={column.id} value={column.id}>
                {column.title}
              </option>
            ))}
          </select>
        </label>

        <button type="submit" className="button button-primary">
          Crear tarea
        </button>
      </form>
    </section>
  )
}
