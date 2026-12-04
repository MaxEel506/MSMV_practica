import { useState } from 'react'
import { useNavigate } from 'react-router'

export default function Dashboard() {
  const navigate = useNavigate()
  const [tareas, setTareas] = useState([])
  const [nuevaTarea, setNuevaTarea] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()

    const titulo = nuevaTarea.trim()
    if (!titulo) {
      setError('Escribe una tarea antes de agregarla.')
      return
    }

    setTareas((tareasActuales) => [
      ...tareasActuales,
      { id: crypto.randomUUID(), titulo },
    ])
    setNuevaTarea('')
    setError('')
  }

  const handleEliminar = (id) => {
    setTareas((tareasActuales) =>
      tareasActuales.filter((tarea) => tarea.id !== id),
    )
  }

  return (
    <main className="min-h-screen bg-[#19171b] px-6 py-10 text-[#eee7eb]">
      <div className="mx-auto max-w-3xl">
        <header className="flex items-start justify-between gap-4">
          <div>
            <p className="font-serif text-lg font-semibold text-[#c18da0]">WorkFiller</p>
            <h1 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#eee7eb]">
              Mis tareas
            </h1>
            <p className="mt-2 text-[#c0b5bc]">
              Organiza tus pendientes y lleva el control de tu progreso.
            </p>
          </div>
          <button
            type="button"
            onClick={() => navigate('/login')}
            className="shrink-0 rounded-md border border-[#4c4049] bg-[#242127] px-4 py-2 text-sm font-semibold hover:bg-[#332d35] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c18da0]"
          >
            Cerrar sesión
          </button>
        </header>

        <section
          aria-label="Resumen de tareas"
          className="mt-8 rounded-xl border border-[#563844] bg-[#30232a] p-5"
        >
          <p className="text-sm font-medium text-[#d3a6b5]">Tareas registradas</p>
          <p
            aria-live="polite"
            className="mt-1 text-3xl font-bold text-[#f2e8ed]"
          >
            {tareas.length}
          </p>
        </section>

        <section className="mt-8 rounded-xl border border-[#403640] bg-[#242127] p-6 shadow-sm">
          <h2 className="font-serif text-xl font-semibold text-[#eee7eb]">Agregar una tarea</h2>
          <form onSubmit={handleSubmit} className="mt-4 flex flex-col gap-3 sm:flex-row">
            <label htmlFor="nueva-tarea" className="sr-only">
              Nombre de la tarea
            </label>
            <input
              id="nueva-tarea"
              name="nueva-tarea"
              type="text"
              value={nuevaTarea}
              onChange={(event) => setNuevaTarea(event.target.value)}
              placeholder="Ej. Terminar la práctica"
              className="min-w-0 flex-1 rounded-md border border-[#4c4049] bg-[#2b272d] px-3 py-2 text-[#f4edf1] outline-none placeholder:text-[#978a92] focus:border-[#a26b81] focus:ring-2 focus:ring-[#523540]"
            />
            <button
              type="submit"
              className="rounded-md bg-[#6f3a4d] px-5 py-2 text-sm font-semibold text-white hover:bg-[#82485c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c18da0]"
            >
              Agregar tarea
            </button>
          </form>

          {error && (
            <p role="alert" className="mt-3 text-sm font-medium text-[#e8a4aa]">
              {error}
            </p>
          )}
        </section>

        <section className="mt-8">
          <h2 className="font-serif text-xl font-semibold text-[#eee7eb]">Lista de tareas</h2>
          {tareas.length === 0 ? (
            <p className="mt-4 rounded-lg border border-dashed border-[#4c4049] p-6 text-center text-[#c0b5bc]">
              Aún no tienes tareas. Agrega una para comenzar.
            </p>
          ) : (
            <ul className="mt-4 space-y-3">
              {tareas.map((tarea) => (
                <li
                  key={tarea.id}
                  className="flex items-center justify-between gap-4 rounded-lg border border-[#403640] bg-[#242127] p-4"
                >
                  <span className="break-words">{tarea.titulo}</span>
                  <button
                    type="button"
                    onClick={() => handleEliminar(tarea.id)}
                    className="shrink-0 rounded-md px-3 py-2 text-sm font-semibold text-[#e8a4aa] hover:bg-[#38262a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#e8a4aa]"
                    aria-label={`Eliminar tarea: ${tarea.titulo}`}
                  >
                    Eliminar
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </main>
  )
}