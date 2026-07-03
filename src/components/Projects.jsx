import { useState } from 'react'
import { projects } from '../data/portfolio'
import { useTheme } from '../themes/ThemeContext'

export default function Projects() {
  const { themeId } = useTheme()
  const [active, setActive] = useState(null)

  const isNaruto    = themeId === 'naruto'
  const isGot       = themeId === 'got'
  const isCyberpunk = themeId === 'cyberpunk'

  const sectionLabel = isNaruto ? '📜 Mission Scrolls' : isGot ? '⚔️ Great Works' : isCyberpunk ? '// PROJECTS.EXE' : 'Projects'
  const sectionSub   = isNaruto ? 'Six S-rank missions completed in the Land of Elixir'
    : isGot ? 'Six great works forged in the fires of OTP'
    : isCyberpunk ? 'SIX MODULES COMPILED. ALL SYSTEMS OPERATIONAL.'
    : 'Six Elixir projects built to match Pinterest\'s production architecture'

  return (
    <section id="projects" style={{ padding: '100px 24px', background: 'var(--bg)' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>

        <SectionHeader label={sectionLabel} sub={sectionSub} />

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))',
          gap: 20,
          marginTop: 48,
        }}>
          {projects.map((project, i) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={i}
              expanded={active === project.id}
              onToggle={() => setActive(active === project.id ? null : project.id)}
              themeId={themeId}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function ProjectCard({ project, index, expanded, onToggle, themeId }) {
  const [hovered, setHovered] = useState(false)
  const isNaruto    = themeId === 'naruto'
  const isGot       = themeId === 'got'
  const isCyberpunk = themeId === 'cyberpunk'

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: 'var(--bg2)',
        border: `1px solid ${hovered || expanded ? 'var(--accent-border)' : 'var(--border)'}`,
        borderRadius: 'var(--radius)',
        padding: 24,
        cursor: 'pointer',
        transition: 'all 0.25s ease',
        transform: hovered ? 'translateY(-4px)' : 'translateY(0)',
        boxShadow: hovered ? `0 12px 40px rgba(0,0,0,0.3)` : 'none',
        position: 'relative',
        overflow: 'hidden',
      }}
      onClick={onToggle}
    >
      {/* Accent top line */}
      <div style={{
        position: 'absolute', top: 0, left: 0, right: 0, height: 2,
        background: expanded || hovered ? project.color : 'transparent',
        transition: 'all 0.25s',
      }} />

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 12 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <span style={{ fontSize: 28 }}>{project.emoji}</span>
          <div>
            <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--text)', fontFamily: 'var(--font-sans)' }}>
              {isNaruto ? `Mission: ${project.name}` : isGot ? `The ${project.name}` : project.name}
            </div>
            <div style={{ fontSize: 12, color: 'var(--muted)', fontFamily: 'var(--font-mono)', marginTop: 2 }}>
              {project.tagline}
            </div>
          </div>
        </div>
        <span style={{ color: 'var(--muted)', fontSize: 12, transition: 'transform 0.2s', transform: expanded ? 'rotate(180deg)' : 'none' }}>▼</span>
      </div>

      {/* Description */}
      <p style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.65, marginBottom: 16, fontFamily: 'var(--font-sans)' }}>
        {project.description}
      </p>

      {/* Tags */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginBottom: 16 }}>
        {project.tags.map(tag => (
          <span key={tag} style={{
            fontSize: 11, padding: '2px 8px',
            borderRadius: 4,
            background: 'var(--bg3)',
            border: '1px solid var(--border2)',
            color: 'var(--muted)',
            fontFamily: 'var(--font-mono)',
          }}>{tag}</span>
        ))}
      </div>

      {/* Expanded content */}
      {expanded && (
        <div style={{ borderTop: '1px solid var(--border)', paddingTop: 16, marginTop: 4 }}>

          {/* Highlights */}
          <div style={{ marginBottom: 16 }}>
            <div style={{ fontSize: 11, color: 'var(--muted)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 10 }}>
              {isNaruto ? 'Jutsu Mastered' : isGot ? 'Feats of Arms' : isCyberpunk ? '// FEATURES' : 'Key features'}
            </div>
            {project.highlights.map((h, i) => (
              <div key={i} style={{ display: 'flex', gap: 8, marginBottom: 7, fontSize: 13, color: 'var(--text2)', fontFamily: 'var(--font-sans)' }}>
                <span style={{ color: project.color, flexShrink: 0 }}>
                  {isNaruto ? '手' : isGot ? '⚔' : isCyberpunk ? '>' : '→'}
                </span>
                <span>{h}</span>
              </div>
            ))}
          </div>

          {/* Pinterest connection */}
          <div style={{
            background: 'rgba(230,0,35,0.08)',
            border: '1px solid rgba(230,0,35,0.2)',
            borderRadius: 8,
            padding: '10px 14px',
            marginBottom: 16,
          }}>
            <div style={{ fontSize: 11, color: '#ff4444', fontFamily: 'var(--font-mono)', marginBottom: 4 }}>
              📌 Pinterest connection
            </div>
            <div style={{ fontSize: 12, color: 'var(--text2)', lineHeight: 1.6, fontFamily: 'var(--font-sans)' }}>
              {project.pinterest}
            </div>
          </div>

          {/* GitHub link */}
          <a href={project.github} target="_blank" rel="noreferrer"
            onClick={e => e.stopPropagation()}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 6,
              fontSize: 12, fontFamily: 'var(--font-mono)',
              color: 'var(--accent)',
              background: 'var(--accent2)',
              border: '1px solid var(--accent-border)',
              borderRadius: 8,
              padding: '6px 14px',
              textDecoration: 'none',
              transition: 'all 0.15s',
            }}>
            {isCyberpunk ? '// VIEW_SOURCE' : '→ View on GitHub'}
          </a>
        </div>
      )}
    </div>
  )
}

export function SectionHeader({ label, sub }) {
  return (
    <div style={{ marginBottom: 8 }}>
      <div style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--accent)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 10 }}>
        {label}
      </div>
      <p style={{ fontSize: 15, color: 'var(--text2)', fontFamily: 'var(--font-sans)', maxWidth: 600, lineHeight: 1.6 }}>
        {sub}
      </p>
    </div>
  )
}
