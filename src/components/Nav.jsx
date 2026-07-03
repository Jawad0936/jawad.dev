import { useState, useEffect } from 'react'
import ThemeSwitcher from './ThemeSwitcher'
import { personal } from '../data/portfolio'

const links = ['About', 'Projects', 'Skills', 'Experience', 'Blog', 'Contact']

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', handler)
    return () => window.removeEventListener('scroll', handler)
  }, [])

  const scrollTo = (id) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' })
    setMenuOpen(false)
  }

  return (
    <nav style={{
      position: 'fixed',
      top: 0, left: 0, right: 0,
      zIndex: 100,
      background: scrolled ? 'var(--bg)' : 'transparent',
      borderBottom: scrolled ? '1px solid var(--border)' : '1px solid transparent',
      backdropFilter: scrolled ? 'blur(20px)' : 'none',
      transition: 'all 0.3s ease',
      padding: '0 24px',
    }}>
      <div style={{
        maxWidth: 1100,
        margin: '0 auto',
        height: 64,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>

        {/* Logo */}
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 16, fontWeight: 600, color: 'var(--accent)', cursor: 'pointer' }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          {personal.shortName}<span style={{ color: 'var(--muted)', fontWeight: 300 }}>.dev</span>
        </div>

        {/* Desktop links */}
        <div style={{ display: 'flex', gap: 4, alignItems: 'center' }} className="desktop-nav">
          {links.map(link => (
            <button key={link} onClick={() => scrollTo(link)}
              style={{
                background: 'none', border: 'none',
                color: 'var(--text2)', fontSize: 13,
                fontFamily: 'var(--font-sans)',
                padding: '6px 12px', cursor: 'pointer',
                borderRadius: 8,
                transition: 'color 0.15s',
              }}
              onMouseEnter={e => e.target.style.color = 'var(--accent)'}
              onMouseLeave={e => e.target.style.color = 'var(--text2)'}
            >
              {link}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <ThemeSwitcher />
          {/* Hamburger for mobile */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="mobile-menu-btn"
            style={{
              background: 'none', border: '1px solid var(--border2)',
              borderRadius: 8, padding: '6px 10px',
              color: 'var(--text)', cursor: 'pointer',
              display: 'none',
            }}
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          background: 'var(--bg2)',
          borderTop: '1px solid var(--border)',
          padding: 16,
        }}>
          {links.map(link => (
            <button key={link} onClick={() => scrollTo(link)}
              style={{
                display: 'block', width: '100%', textAlign: 'left',
                background: 'none', border: 'none',
                color: 'var(--text)', fontSize: 15,
                fontFamily: 'var(--font-sans)',
                padding: '12px 8px', cursor: 'pointer',
                borderBottom: '1px solid var(--border)',
              }}
            >
              {link}
            </button>
          ))}
        </div>
      )}
    </nav>
  )
}
