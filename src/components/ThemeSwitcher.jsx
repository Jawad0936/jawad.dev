import { useState } from 'react'
import { useTheme } from '../themes/ThemeContext'
import { standardThemes, creativeThemes } from '../themes/themes'

export default function ThemeSwitcher() {
  const { themeId, setThemeId } = useTheme()
  const [open, setOpen] = useState(false)

  return (
    <div style={{ position: 'relative', zIndex: 1000 }}>
      <button
        onClick={() => setOpen(!open)}
        style={{
          background: 'var(--bg2)',
          border: '1px solid var(--border2)',
          borderRadius: 'var(--radius)',
          color: 'var(--text)',
          padding: '8px 14px',
          cursor: 'pointer',
          fontSize: 13,
          fontFamily: 'var(--font-mono)',
          display: 'flex',
          alignItems: 'center',
          gap: 8,
          transition: 'all 0.2s',
        }}
      >
        <span style={{ fontSize: 16 }}>
          {standardThemes.concat(creativeThemes).find(t => t.id === themeId)?.emoji}
        </span>
        <span style={{ color: 'var(--muted)' }}>theme</span>
        <span style={{ color: 'var(--accent)', fontSize: 10 }}>{open ? '▲' : '▼'}</span>
      </button>

      {open && (
        <div style={{
          position: 'absolute',
          right: 0,
          top: 'calc(100% + 8px)',
          background: 'var(--bg2)',
          border: '1px solid var(--border2)',
          borderRadius: 'var(--radius)',
          padding: '12px',
          minWidth: 200,
          boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
        }}>

          {/* Standard */}
          <div style={{ fontSize: 10, color: 'var(--muted)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>
            Standard
          </div>
          {standardThemes.map(t => (
            <ThemeOption key={t.id} theme={t} active={themeId === t.id} onSelect={() => { setThemeId(t.id); setOpen(false) }} />
          ))}

          <div style={{ height: 1, background: 'var(--border)', margin: '10px 0' }} />

          {/* Creative */}
          <div style={{ fontSize: 10, color: 'var(--muted)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 8 }}>
            Creative ✨
          </div>
          {creativeThemes.map(t => (
            <ThemeOption key={t.id} theme={t} active={themeId === t.id} onSelect={() => { setThemeId(t.id); setOpen(false) }} />
          ))}

          <div style={{ height: 1, background: 'var(--border)', margin: '10px 0' }} />
          <div style={{ fontSize: 11, color: 'var(--muted)', fontFamily: 'var(--font-mono)', textAlign: 'center' }}>
            2D Game world — coming soon 🎮
          </div>
        </div>
      )}
    </div>
  )
}

function ThemeOption({ theme, active, onSelect }) {
  const [hovered, setHovered] = useState(false)
  return (
    <button
      onClick={onSelect}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        width: '100%',
        display: 'flex',
        alignItems: 'center',
        gap: 10,
        padding: '7px 10px',
        borderRadius: 8,
        border: active ? '1px solid var(--accent-border)' : '1px solid transparent',
        background: active ? 'var(--accent2)' : hovered ? 'var(--bg3)' : 'transparent',
        color: active ? 'var(--accent)' : 'var(--text)',
        cursor: 'pointer',
        fontSize: 13,
        fontFamily: 'var(--font-sans)',
        textAlign: 'left',
        marginBottom: 3,
        transition: 'all 0.15s',
      }}
    >
      <span style={{ fontSize: 16 }}>{theme.emoji}</span>
      <span>{theme.name}</span>
      {active && <span style={{ marginLeft: 'auto', fontSize: 10, color: 'var(--accent)' }}>active</span>}
    </button>
  )
}
