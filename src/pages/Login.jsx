import { useState } from 'react'
import { Link, useNavigate } from 'react-router'

export default function Login() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    setError('')

    const emailIngresado = email.trim()
    const correoValido = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailIngresado)

    if (!emailIngresado || !password.trim()) {
      setError('Completa el correo y la contraseña.')
      return
    }

    if (!correoValido) {
      setError('Ingresa un correo electrónico válido.')
      return
    }

    if (emailIngresado === 'admin@cbtis.mx' && password === '1234') {
      navigate('/dashboard')
      return
    }

    setError('El correo o la contraseña son incorrectos.')
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#19171b] px-6 py-12 text-[#eee7eb]">
      <section className="w-full max-w-md rounded-xl border border-[#403640] bg-[#242127] p-8 shadow-sm">
        <Link
          to="/"
          className="text-sm font-semibold text-[#c18da0] hover:text-[#d3a6b5]"
        >
          &larr; Volver al inicio
        </Link>
        <p className="mt-6 font-serif text-lg font-semibold text-[#c18da0]">
          WorkFiller
        </p>
        <h1 className="mt-2 font-serif text-3xl font-bold tracking-tight text-[#eee7eb]">
          Iniciar sesión
        </h1>
        <p className="mt-2 text-sm text-[#c0b5bc]">
          Ingresa tus datos para continuar al panel de tareas.
        </p>

        <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
          <div>
            <label
              htmlFor="email"
              className="mb-2 block text-sm font-medium text-[#ded3d9]"
            >
              Correo electrónico
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              className="w-full rounded-md border border-[#4c4049] bg-[#2b272d] px-3 py-2 text-[#f4edf1] outline-none focus:border-[#a26b81] focus:ring-2 focus:ring-[#523540]"
            />
          </div>

          <div>
            <label
              htmlFor="password"
              className="mb-2 block text-sm font-medium text-[#ded3d9]"
            >
              Contraseña
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className="w-full rounded-md border border-[#4c4049] bg-[#2b272d] px-3 py-2 text-[#f4edf1] outline-none focus:border-[#a26b81] focus:ring-2 focus:ring-[#523540]"
            />
          </div>

          {error && (
            <p role="alert" className="text-sm font-medium text-[#e8a4aa]">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full rounded-md bg-[#6f3a4d] px-4 py-3 text-sm font-semibold text-white hover:bg-[#82485c] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#c18da0]"
          >
            Entrar
          </button>
        </form>

      </section>
    </main>
  )
}