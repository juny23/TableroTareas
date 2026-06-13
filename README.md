# Kanban Drag & Drop

Aplicación Kanban creada con React y TypeScript. Permite crear tareas, moverlas entre columnas usando drag-and-drop y eliminarlas. También incluye un modo claro/oscuro y persiste el estado en `localStorage`.

## Características

- Panel Kanban con columnas: `Por hacer`, `En progreso` y `Hecho`
- Crear nuevas tareas con título y descripción
- Mover tareas entre columnas con `@dnd-kit`
- Eliminar tareas desde el botón `Eliminar`
- Tema claro/oscuro con persistencia en `localStorage`
- Estado global con `zustand`

## Requisitos

- Node.js 18+ (o compatible)
- npm

## Instalación

1. Abre una terminal en la carpeta del proyecto:

```bash
cd "C:\Users\cjurl\OneDrive\Documentos\PROYECTOS PERSONALES\DragAndDrop"
```

2. Instala las dependencias:

```bash
npm install
```

## Ejecución

Inicia el servidor de desarrollo:

```bash
npm run dev
```

Abre el enlace que muestre Vite en tu navegador.

## Uso

- Escribe un título y descripción en el formulario para crear una tarea.
- Arrastra la tarjeta de tarea de una columna a otra para cambiar su estado.
- Haz clic en `Eliminar` para borrar una tarea.
- Usa el botón `Modo oscuro` / `Modo claro` para cambiar el tema.

## Estructura del proyecto

- `src/main.tsx`: Punto de entrada de la aplicación.
- `src/App.tsx`: Contiene la lógica principal y la configuración de drag-and-drop.
- `src/store.ts`: Estado global con `zustand` y persistencia en `localStorage`.
- `src/components/TaskForm.tsx`: Formulario para crear tareas.
- `src/components/KanbanColumn.tsx`: Columnas del tablero.
- `src/components/TaskCard.tsx`: Tarjeta de tarea arrastrable.
- `src/styles.css`: Estilos de la aplicación y soporte claro/oscuro.

## Dependencias principales

- `react`
- `react-dom`
- `typescript`
- `vite`
- `@dnd-kit/core`
- `@dnd-kit/utilities`
- `zustand`

## Notas

La aplicación guarda las tareas y el tema seleccionado en el navegador, de modo que los datos permanecen después de recargar la página.
