import { Link } from 'react-router'

const beneficios = [
  {
    id: 'organizacion',
    titulo: 'Organiza tus pendientes',
    descripcion: 'Reúne tus tareas en una lista sencilla y fácil de consultar.',
  },
  {
    id: 'seguimiento',
    titulo: 'Sigue tu progreso',
    descripcion: 'Consulta cuántas tareas tienes registradas desde tu panel.',
  },
  {
    id: 'control',
    titulo: 'Mantén el control',
    descripcion: 'Agrega o elimina tareas cuando cambien tus prioridades.',
  },
]

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#19171b] text-[#eee7eb]">
      <header className="border-b border-[#39323a] bg-[#211e23]">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link to="/" className="font-serif text-xl font-bold tracking-tight">
            WorkFiller
          </Link>
          <nav aria-label="Navegación principal">
            <Link
              to="/login"
              className="rounded-md px-4 py-2 text-sm font-semibold text-[#c18da0] hover:bg-[#33252d] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c18da0]"
            >
              Iniciar sesión
            </Link>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-16 sm:py-20">
        <section className="grid items-center gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <div className="max-w-2xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.18em] text-[#c18da0]">
              Un espacio para organizarte
            </p>
            <h1 className="font-serif text-5xl font-medium leading-tight tracking-tight text-[#eee7eb] sm:text-6xl">
              Haz espacio para lo que importa.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-[#c0b5bc]">
              WorkFiller te ayuda a reunir tus pendientes, avanzar a tu ritmo y
              mantener tus prioridades a la vista.
            </p>
            <Link
              to="/login"
              className="mt-8 inline-flex rounded-md bg-[#6f3a4d] px-5 py-3 text-sm font-semibold text-white hover:bg-[#82485c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c18da0]"
            >
              Entrar a mi espacio
            </Link>
          </div>

          <aside
            aria-labelledby="beneficios-titulo"
            className="rounded-2xl border border-[#403640] bg-[#242127] p-6 shadow-sm sm:p-8"
          >
            <p className="text-sm font-semibold uppercase tracking-wide text-[#c18da0]">
              Menos ruido, más enfoque
            </p>
            <h2
              id="beneficios-titulo"
              className="mt-2 font-serif text-2xl font-semibold text-[#eee7eb]"
            >
              Una forma sencilla de avanzar
            </h2>
            <ul className="mt-5 divide-y divide-[#403640]">
              {beneficios.map((beneficio, indice) => (
                <li key={beneficio.id} className="flex gap-4 py-4 first:pt-2">
                  <span className="font-serif text-xl text-[#c18da0]">
                    0{indice + 1}
                  </span>
                  <div>
                    <h3 className="font-semibold text-[#eee7eb]">
                      {beneficio.titulo}
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-[#c0b5bc]">
                      {beneficio.descripcion}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </aside>
        </section>
      </main>
    </div>
  )
}