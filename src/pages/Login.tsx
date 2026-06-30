import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { useAuth } from '../stores/useAuth'

const schema = z.object({
  email: z.string().email('Enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
})

type FormData = z.infer<typeof schema>

function Login() {
  const navigate = useNavigate()
  const { login, isAuthenticated, isLoading } = useAuth()
  const [serverError, setServerError] = useState('')

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({ resolver: zodResolver(schema) })

  useEffect(() => {
    if (isAuthenticated) navigate('/blog')
  }, [isAuthenticated, navigate])

  const onSubmit = async (data: FormData) => {
    setServerError('')
    try {
      await login(data.email, data.password)
      navigate('/blog')
    } catch {
      setServerError('Invalid email or password. Please try again.')
    }
  }

  const fieldStyle = (hasError: boolean) => ({
    width: '100%',
    padding: '0.875rem 1rem',
    backgroundColor: 'rgba(255,255,255,0.03)',
    border: `1px solid ${hasError ? '#B05035' : 'rgba(201,169,110,0.15)'}`,
    color: '#FFFFFF',
    fontSize: '0.875rem',
    outline: 'none',
  })

  return (
    <section
      className="min-h-[calc(100vh-80px)] flex items-center justify-center px-6 py-20"
      style={{ backgroundColor: '#0C0C0C' }}
    >
      <div className="w-full max-w-sm">

        {/* Logo */}
        <div className="text-center mb-10">
          <Link to="/">
            <p
              className="font-playfair text-4xl font-bold tracking-[0.3em] uppercase mb-3"
              style={{ color: '#C9A96E' }}
            >
              Davidoff
            </p>
          </Link>
          <p className="font-playfair italic text-sm mb-6" style={{ color: '#555555' }}>
            Time Beautifully Filled
          </p>
          <h1
            className="font-playfair text-2xl font-semibold mb-2"
            style={{ color: '#FFFFFF' }}
          >
            Journal Login
          </h1>
          <p className="text-xs" style={{ color: '#555555' }}>
            Access the Davidoff journal and create new entries
          </p>
        </div>

        {/* Form card */}
        <div
          className="p-9"
          style={{ backgroundColor: '#141414', border: '1px solid rgba(201,169,110,0.15)' }}
        >
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

            {serverError && (
              <div
                className="text-xs text-center p-3"
                style={{
                  backgroundColor: 'rgba(176,80,53,0.1)',
                  border: '1px solid rgba(176,80,53,0.3)',
                  color: '#B05035',
                }}
              >
                {serverError}
              </div>
            )}

            <div>
              <label className="block text-xs tracking-[0.2em] uppercase mb-2" style={{ color: '#555555' }}>
                Email
              </label>
              <input
                {...register('email')}
                type="email"
                placeholder="your@email.com"
                autoComplete="email"
                style={fieldStyle(!!errors.email)}
              />
              {errors.email && (
                <p className="text-xs mt-1" style={{ color: '#B05035' }}>{errors.email.message}</p>
              )}
            </div>

            <div>
              <label className="block text-xs tracking-[0.2em] uppercase mb-2" style={{ color: '#555555' }}>
                Password
              </label>
              <input
                {...register('password')}
                type="password"
                placeholder="••••••••"
                autoComplete="current-password"
                style={fieldStyle(!!errors.password)}
              />
              {errors.password && (
                <p className="text-xs mt-1" style={{ color: '#B05035' }}>{errors.password.message}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting || isLoading}
              className="w-full py-3.5 text-xs tracking-[0.25em] uppercase font-semibold transition-all hover:bg-[#D4B578] disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ backgroundColor: '#C9A96E', color: '#0C0C0C' }}
            >
              {isSubmitting || isLoading ? 'Signing in…' : 'Sign In'}
            </button>

          </form>
        </div>

        <p className="text-center text-xs mt-6" style={{ color: '#333333' }}>
          Contact{' '}
          <a
            href="https://www.davidoff.com"
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#C9A96E]"
            style={{ color: '#444444' }}
          >
            davidoff.com
          </a>{' '}
          for access enquiries
        </p>

      </div>
    </section>
  )
}

export default Login
