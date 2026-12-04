import { Link } from 'react-router'

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#19171b] px-6 py-12 text-center text-[#eee7eb]">
      <section className="max-w-md">
        <p className="mb-8 font-serif text-lg font-semibold text-[#c18da0]">
          WorkFiller
        </p>
        <p className="text-sm font-bold uppercase tracking-widest text-[#c18da0]">
          Error 404
        </p>
        <h1 className="mt-3 font-serif text-3xl font-bold tracking-tight text-[#eee7eb]">
          Página no encontrada
        </h1>
        <p className="mt-3 text-[#c0b5bc]">
          La dirección que ingresaste no existe. Puedes volver al inicio y
          continuar desde ahí.
        </p>
        <Link
          to="/"
          className="mt-6 inline-flex rounded-md bg-[#6f3a4d] px-5 py-3 text-sm font-semibold text-white hover:bg-[#82485c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c18da0]"
        >
          Volver a la página de inicio
        </Link>
      </section>
    </main>
  )
}