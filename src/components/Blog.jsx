import { blogPosts } from '../data/portfolio'
import { useTheme } from '../themes/ThemeContext'
import { SectionHeader } from './Projects'

export default function Blog() {
  const { themeId } = useTheme()
  const isNaruto    = themeId === 'naruto'
  const isGot       = themeId === 'got'
  const isCyberpunk = themeId === 'cyberpunk'

  return (
    <section id="blog" style={{ padding: '100px 24px', background: 'var(--bg2)' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>

        <SectionHeader
          label={isNaruto ? '📖 The Chronicles' : isGot ? '📜 The Maester\'s Notes' : isCyberpunk ? '// BLOG.LOG' : 'Blog'}
          sub={isNaruto ? 'Wisdom shared from the battlefield — scroll and be enlightened'
            : isGot ? 'Knowledge recorded by the maester for future generations'
            : isCyberpunk ? 'TRANSMITTING KNOWLEDGE PACKETS...'
            : 'Writing about what I build and what I learn'}
        />

        <div style={{ marginTop: 48, display: 'grid', gap: 20 }}>
          {blogPosts.map((post, i) => (
            <BlogCard key={i} post={post} themeId={themeId} />
          ))}

          {/* Coming soon cards */}
          {['Building a Rate Limiter in Elixir — The Pinterest Way',
            'GenStage and Broadway: Fan-out Notifications at Scale',
            'Distributed Caching with Horde and libcluster'].map((title, i) => (
            <BlogCard key={`soon-${i}`} post={{ title, tags: ['Elixir', 'Coming soon'], readTime: 'coming soon', date: '2026' }} themeId={themeId} comingSoon />
          ))}
        </div>

        {/* Medium CTA */}
        <div style={{ marginTop: 36, textAlign: 'center' }}>
          <a href="https://medium.com/@jawad.ul.hassan2001" target="_blank" rel="noreferrer"
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              padding: '10px 24px',
              borderRadius: 'var(--radius)',
              background: 'var(--accent2)',
              border: '1px solid var(--accent-border)',
              color: 'var(--accent)',
              fontFamily: 'var(--font-mono)',
              fontSize: 13,
              textDecoration: 'none',
              transition: 'all 0.2s',
            }}>
            {isCyberpunk ? '// READ_MORE.EXE' : isNaruto ? '📖 Read more scrolls on Medium' : '→ Read more on Medium'}
          </a>
        </div>
      </div>
    </section>
  )
}

function BlogCard({ post, themeId, comingSoon }) {
  const [hovered, setHovered] = useState(false)
  const isCyberpunk = themeId === 'cyberpunk'

  return (
    <a
      href={comingSoon ? undefined : post.link}
      target="_blank" rel="noreferrer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'block',
        background: 'var(--bg3)',
        border: `1px solid ${hovered && !comingSoon ? 'var(--accent-border)' : 'var(--border)'}`,
        borderRadius: 'var(--radius)',
        padding: '20px 24px',
        textDecoration: 'none',
        transition: 'all 0.2s',
        opacity: comingSoon ? 0.55 : 1,
        cursor: comingSoon ? 'default' : 'pointer',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 12 }}>
        <div style={{ flex: 1 }}>
          <div style={{
            fontSize: 15, fontWeight: 500,
            color: 'var(--text)',
            fontFamily: 'var(--font-sans)',
            marginBottom: 10,
            lineHeight: 1.4,
          }}>
            {post.title}
          </div>
          {post.subtitle && (
            <div style={{ fontSize: 13, color: 'var(--text2)', fontFamily: 'var(--font-sans)', marginBottom: 12, lineHeight: 1.5 }}>
              {post.subtitle}
            </div>
          )}
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {post.tags?.map(tag => (
              <span key={tag} style={{
                fontSize: 11, padding: '2px 8px',
                borderRadius: 4,
                background: 'var(--bg2)',
                border: '1px solid var(--border2)',
                color: 'var(--muted)',
                fontFamily: 'var(--font-mono)',
              }}>{tag}</span>
            ))}
          </div>
        </div>
        <div style={{ textAlign: 'right', flexShrink: 0 }}>
          <div style={{ fontSize: 12, color: 'var(--muted)', fontFamily: 'var(--font-mono)' }}>{post.readTime}</div>
          <div style={{ fontSize: 11, color: 'var(--muted)', fontFamily: 'var(--font-mono)', marginTop: 4 }}>{post.date}</div>
        </div>
      </div>
    </a>
  )
}

// useState wasn't imported above — fix
import { useState } from 'react'
