import { useEffect } from 'react'
import { useNavigate, Link } from 'react-router'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import Backendless from '../lib/backendless'
import { useAuth } from '../stores/useAuth'

const schema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters'),
  content: z.string().min(20, 'Content must be at least 20 characters'),
  author: z.string().min(2, 'Author name is required'),
  tags: z.string().optional(),
})

type FormData = z.infer<typeof schema>

function CreateBlog() {
  const navigate = useNavigate()
  const { isAuthenticated, authChecked, user } = useAuth()

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: { author: user?.email ?? '', tags: '' },
  })

  useEffect(() => {
    if (authChecked && !isAuthenticated) navigate('/login')
  }, [authChecked, isAuthenticated, navigate])

  const onSubmit = async (data: FormData) => {
    try {
      await Backendless.Data.of('Blog').save(data)
      navigate('/blog')
    } catch {
      alert('Failed to publish. Please try again.')
    }
  }

  // Still checking session — avoid flashing the form or redirecting prematurely
  if (!authChecked) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center" style={{ backgroundColor: '#0C0C0C' }}>
        <div
          className="w-7 h-7 rounded-full border-2 border-t-transparent animate-spin"
          style={{ borderColor: '#C9A96E', borderTopColor: 'transparent' }}
        />
      </div>
    )
  }

  if (!isAuthenticated) return null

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
    <div>
      {/* Header */}
      <section
        className="px-6 py-24"
        style={{ background: 'linear-gradient(180deg, #080808 0%, #0C0C0C 100%)', borderBottom: '1px solid rgba(201,169,110,0.1)' }}
      >
        <div className="max-w-2xl mx-auto">
          <Link
            to="/blog"
            className="text-xs tracking-[0.2em] uppercase inline-block mb-8 transition-colors text-[#555555] hover:text-[#C9A96E]"
          >
            ← Back to Journal
          </Link>
          <p className="text-xs tracking-[0.4em] uppercase mb-4" style={{ color: '#C9A96E' }}>
            The Journal
          </p>
          <h1
            className="font-playfair text-5xl font-bold"
            style={{ color: '#FFFFFF' }}
          >
            New Entry
          </h1>
        </div>
      </section>

      {/* Form */}
      <section className="px-6 py-16" style={{ backgroundColor: '#0C0C0C' }}>
        <div className="max-w-2xl mx-auto">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

            <div>
              <label className="block text-xs tracking-[0.2em] uppercase mb-2" style={{ color: '#555555' }}>
                Title
              </label>
              <input
                {...register('title')}
                type="text"
                placeholder="Post title…"
                style={fieldStyle(!!errors.title)}
              />
              {errors.title && (
                <p className="text-xs mt-1" style={{ color: '#B05035' }}>
                  {errors.title.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-xs tracking-[0.2em] uppercase mb-2" style={{ color: '#555555' }}>
                Author
              </label>
              <input
                {...register('author')}
                type="text"
                placeholder="Your name…"
                style={fieldStyle(!!errors.author)}
              />
              {errors.author && (
                <p className="text-xs mt-1" style={{ color: '#B05035' }}>
                  {errors.author.message}
                </p>
              )}
            </div>

            <div>
              <label className="block text-xs tracking-[0.2em] uppercase mb-2" style={{ color: '#555555' }}>
                Tags / Categories <span style={{ color: '#3A3A3A' }}>(optional)</span>
              </label>
              <input
                {...register('tags')}
                type="text"
                placeholder="e.g. Tasting Notes, Heritage, Events"
                style={fieldStyle(false)}
              />
              <p className="text-xs mt-1" style={{ color: '#3A3A3A' }}>
                Separate multiple tags with commas
              </p>
            </div>

            <div>
              <label className="block text-xs tracking-[0.2em] uppercase mb-2" style={{ color: '#555555' }}>
                Content
              </label>
              <textarea
                {...register('content')}
                rows={14}
                placeholder="Write your post…"
                style={{ ...fieldStyle(!!errors.content), resize: 'none' }}
              />
              {errors.content && (
                <p className="text-xs mt-1" style={{ color: '#B05035' }}>
                  {errors.content.message}
                </p>
              )}
            </div>

            <div className="flex gap-4 pt-2">
              <button
                type="submit"
                disabled={isSubmitting}
                className="px-8 py-3.5 text-xs tracking-[0.25em] uppercase font-semibold transition-all hover:bg-[#D4B578] disabled:opacity-50 disabled:cursor-not-allowed"
                style={{ backgroundColor: '#C9A96E', color: '#0C0C0C' }}
              >
                {isSubmitting ? 'Publishing…' : 'Publish'}
              </button>
              <Link
                to="/blog"
                className="px-8 py-3.5 text-xs tracking-[0.25em] uppercase font-semibold transition-all text-[#555555] hover:text-white"
                style={{ border: '1px solid rgba(255,255,255,0.1)' }}
              >
                Cancel
              </Link>
            </div>

          </form>
        </div>
      </section>
    </div>
  )
}

export default CreateBlog
