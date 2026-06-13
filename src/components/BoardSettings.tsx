import { FormEvent, useState } from 'react'
import { useKanbanStore } from '../store'
import { BoardColumn } from '../types'

interface BoardSettingsProps {
  onRemoveColumn: (column: BoardColumn) => void
}

export function BoardSettings({ onRemoveColumn }: BoardSettingsProps) {
  const [sectionTitle, setSectionTitle] = useState('')
  const addColumn = useKanbanStore((state) => state.addColumn)
  const columns = useKanbanStore((state) => state.columns)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const title = sectionTitle.trim()
    if (!title) return

    addColumn(title)
    setSectionTitle('')
  }

  return (
    <section className="board-settings">
      <h2>📋 Estados del tablero</h2>
      <p>Crea nuevas columnas y organiza tu flujo de trabajo.</p>

      <form className="section-form" onSubmit={handleSubmit}>
        <label>
          Nuevo estado
          <input
            type="text"
            value={sectionTitle}
            onChange={(event) => setSectionTitle(event.target.value)}
            placeholder="Ej. En revisión, Backlog, QA..."
            autoComplete="off"
          />
        </label>
        <button type="submit" className="button button-primary">
          + Añadir estado
        </button>
      </form>

      <div className="section-list">
        {columns.map((column) => (
          <div key={column.id} className="section-item">
            <span>{column.title}</span>
            {!column.isDefault && (
              <button
                className="button button-ghost button-small"
                type="button"
                onClick={() => onRemoveColumn(column)}
                aria-label={`Eliminar columna ${column.title}`}
              >
                Eliminar
              </button>
            )}
          </div>
        ))}
      </div>
    </section>
  )
}