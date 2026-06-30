import { useState, useEffect } from 'react'
import { Link } from 'react-router'
import { FiPlus, FiX } from 'react-icons/fi'
import Backendless from '../lib/backendless'
import { useAuth } from '../stores/useAuth'

interface BlogPost {
  objectId: string
  title: string
  content: string
  author: string
  tags?: string
  created: number
}

function Blog() {
  const [posts, setPosts] = useState<BlogPost[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [selected, setSelected] = useState<BlogPost | null>(null)
  const { isAuthenticated } = useAuth()

  useEffect(() => {
    const load = async () => {
      try {
        const qb = Backendless.DataQueryBuilder.create()
          .setSortBy(['created DESC'])
          .setPageSize(20)
        const result = await Backendless.Data.of('Blog').find<BlogPost>(qb)
        setPosts(result)
      } catch {
        setError('Unable to load the journal. Please try again later.')
      } finally {
        setLoading(false)
      }
    }
    load()
  }, [])

  const formatDate = (ts: number) =>
    new Date(ts).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

  const excerpt = (text: string, max = 200) =>
    text.length > max ? text.slice(0, max).trimEnd() + '…' : text

  const parseTags = (tags?: string) =>
    tags ? tags.split(',').map(t => t.trim()).filter(Boolean) : []

  return (
    <div>
      {/* Header */}
      <section
        className="px-6 py-32 text-center"
        style={{ background: 'linear-gradient(180deg, #080808 0%, #0C0C0C 100%)', borderBottom: '1px solid rgba(201,169,110,0.1)' }}
      >
        <div className="max-w-3xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 mb-5">
            <div>
              <p className="text-xs tracking-[0.4em] uppercase mb-5" style={{ color: '#C9A96E' }}>
                The Journal
              </p>
              <h1
                className="font-playfair text-5xl md:text-7xl font-bold"
                style={{ color: '#FFFFFF' }}
              >
                Blog
              </h1>
            </div>
          </div>
          <div className="h-px w-20 mx-auto mb-6" style={{ backgroundColor: 'rgba(201,169,110,0.4)' }} />
          <p className="text-base leading-relaxed" style={{ color: '#666666' }}>
            Stories, insights, and tastings from the world of Davidoff and the
            global community of aficionados.
          </p>
          {isAuthenticated && (
            <div className="mt-8">
              <Link
                to="/blog/create"
                className="inline-flex items-center gap-2 px-6 py-3 text-xs tracking-[0.2em] uppercase font-semibold transition-all hover:bg-[#D4B578]"
                style={{ backgroundColor: '#C9A96E', color: '#0C0C0C' }}
              >
                <FiPlus size={14} /> New Post
              </Link>
            </div>
          )}
        </div>
      </section>

      {/* Posts */}
      <section className="px-6 py-24" style={{ backgroundColor: '#0C0C0C' }}>
        <div className="max-w-6xl mx-auto">

          {loading && (
            <div className="flex flex-col items-center py-24 gap-5">
              <div
                className="w-8 h-8 rounded-full border-2 border-t-transparent animate-spin"
                style={{ borderColor: '#C9A96E', borderTopColor: 'transparent' }}
              />
              <p className="text-sm" style={{ color: '#444444' }}>Loading the journal…</p>
            </div>
          )}

          {error && (
            <p className="text-center py-16 text-sm" style={{ color: '#B05035' }}>{error}</p>
          )}

          {!loading && !error && posts.length === 0 && (
            <div className="text-center py-24">
              <p
                className="font-playfair text-3xl mb-4"
                style={{ color: '#FFFFFF' }}
              >
                No stories yet
              </p>
              <p className="text-sm" style={{ color: '#444444' }}>
                {isAuthenticated
                  ? 'Be the first to contribute to the journal.'
                  : 'Check back soon for stories from the world of Davidoff.'}
              </p>
            </div>
          )}

          {!loading && !error && posts.length > 0 && (
            <div className="grid md:grid-cols-2 gap-6">
              {posts.map((post) => (
                <article
                  key={post.objectId}
                  className="p-8 transition-all duration-300 cursor-pointer"
                  style={{ backgroundColor: '#141414', border: '1px solid rgba(255,255,255,0.05)' }}
                  onClick={() => setSelected(post)}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = 'rgba(201,169,110,0.3)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = 'rgba(255,255,255,0.05)'
                  }}
                >
                  <div className="flex items-center justify-between mb-5">
                    <p className="text-xs tracking-[0.2em] uppercase" style={{ color: '#555555' }}>
                      {post.author}
                    </p>
                    {post.created && (
                      <p className="text-xs" style={{ color: '#333333' }}>
                        {formatDate(post.created)}
                      </p>
                    )}
                  </div>
                  <h2
                    className="font-playfair text-2xl font-semibold mb-4 leading-snug"
                    style={{ color: '#FFFFFF' }}
                  >
                    {post.title}
                  </h2>
                  {parseTags(post.tags).length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {parseTags(post.tags).map((tag) => (
                        <span
                          key={tag}
                          className="text-xs px-2.5 py-0.5"
                          style={{ backgroundColor: 'rgba(201,169,110,0.1)', color: '#C9A96E' }}
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}
                  <p className="text-sm leading-relaxed mb-6" style={{ color: '#666666' }}>
                    {excerpt(post.content)}
                  </p>
                  <button
                    className="text-xs tracking-[0.2em] uppercase transition-colors"
                    style={{ color: '#C9A96E' }}
                    onMouseEnter={e => (e.currentTarget.style.color = '#E5C98A')}
                    onMouseLeave={e => (e.currentTarget.style.color = '#C9A96E')}
                  >
                    Read More →
                  </button>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Full Post Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: 'rgba(0,0,0,0.9)', backdropFilter: 'blur(8px)' }}
          onClick={() => setSelected(null)}
        >
          <div
            className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto p-10"
            style={{ backgroundColor: '#111111', border: '1px solid rgba(201,169,110,0.2)' }}
            onClick={e => e.stopPropagation()}
          >
            <button
              onClick={() => setSelected(null)}
              className="absolute top-6 right-6 text-[#444444] hover:text-white transition-colors"
            >
              <FiX size={18} />
            </button>

            <div className="flex items-center justify-between mb-6">
              <p className="text-xs tracking-[0.2em] uppercase" style={{ color: '#C9A96E' }}>
                {selected.author}
              </p>
              {selected.created && (
                <p className="text-xs" style={{ color: '#333333' }}>
                  {formatDate(selected.created)}
                </p>
              )}
            </div>
            <h2
              className="font-playfair text-3xl font-bold mb-4 leading-snug"
              style={{ color: '#FFFFFF' }}
            >
              {selected.title}
            </h2>
            {parseTags(selected.tags).length > 0 && (
              <div className="flex flex-wrap gap-1.5 mb-6">
                {parseTags(selected.tags).map((tag) => (
                  <span
                    key={tag}
                    className="text-xs px-2.5 py-0.5"
                    style={{ backgroundColor: 'rgba(201,169,110,0.1)', color: '#C9A96E' }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            )}
            <div
              className="text-sm leading-relaxed whitespace-pre-wrap"
              style={{ color: '#777777' }}
            >
              {selected.content}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Blog
