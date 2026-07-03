import { useState, useEffect, useRef } from 'react'
import { skills } from '../data/portfolio'
import { useTheme } from '../themes/ThemeContext'
import { SectionHeader } from './Projects'

const categories = ['all', 'backend', 'frontend', 'mobile', 'database', 'devops']

const techIcons = {
  'Elixir':       '⚗️',
  'Phoenix':      '🔥',
  'OTP / GenServer': '🔄',
  'LiveView':     '⚡',
  'PostgreSQL':   '🐘',
  'Ecto':         '🗄️',
  'Java':         '☕',
  'React Native': '📱',
  'React':        '⚛️',
  'Node.js':      '🟢',
  'MongoDB':      '🍃',
  'Docker':       '🐳',
}

export default function Skills() {
  const { themeId } = useTheme()
  const [filter, setFilter] = useState('all')
  const [animated, setAnimated] = useState(false)
  const ref = useRef(null)

  const isNaruto    = themeId === 'naruto'
  const isGot       = themeId === 'got'
  const isCyberpunk = themeId === 'cyberpunk'

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setAnimated(true)
    }, { threshold: 0.2 })
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  const filtered = filter === 'all' ? skills : skills.filter(s => s.category === filter)

  return (
    <section id="skills" ref={ref} style={{ padding: '100px 24px', background: 'var(--bg2)' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>

        <SectionHeader
          label={isNaruto ? '🌀 Chakra Natures' : isGot ? '🛡️ Arms & Craft' : isCyberpunk ? '// SKILL_TREE.JSON' : 'Skills'}
          sub={isNaruto ? 'Techniques mastered through years of grueling training in the art of code'
            : isGot ? 'The weapons and crafts I have forged through years of service'
            : isCyberpunk ? 'LOADING NEURAL IMPLANTS... ALL MODULES INSTALLED'
            : 'Technologies I work with — built and proven through real projects'}
        />

        {/* Filter chips */}
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', margin: '28px 0' }}>
          {categories.map(cat => (
            <button key={cat} onClick={() => setFilter(cat)}
              style={{
                padding: '5px 14px',
                borderRadius: 20,
                border: `1px solid ${filter === cat ? 'var(--accent-border)' : 'var(--border2)'}`,
                background: filter === cat ? 'var(--accent2)' : 'var(--bg3)',
                color: filter === cat ? 'var(--accent)' : 'var(--muted)',
                fontSize: 12,
                fontFamily: 'var(--font-mono)',
                cursor: 'pointer',
                textTransform: 'capitalize',
                transition: 'all 0.15s',
              }}>
              {cat}
            </button>
          ))}
        </div>

        {/* Skills grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))',
          gap: 16,
        }}>
          {filtered.map((skill, i) => (
            <SkillBar key={skill.name} skill={skill} animated={animated} delay={i * 60} themeId={themeId} />
          ))}
        </div>

        {/* Extra tech stack icons row */}
        <div style={{ marginTop: 48 }}>
          <div style={{ fontSize: 11, color: 'var(--muted)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 16 }}>
            {isCyberpunk ? '// ALSO_IN_ARSENAL' : 'Also comfortable with'}
          </div>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            {['Git', 'REST APIs', 'GraphQL', 'WebSockets', 'GenStage', 'Broadway', 'Horde', 'libcluster', 'Guardian', 'Ecto'].map(t => (
              <span key={t} style={{
                fontSize: 12, padding: '4px 12px',
                border: '1px solid var(--border)',
                borderRadius: 'var(--radius)',
                color: 'var(--text2)',
                background: 'var(--bg3)',
                fontFamily: 'var(--font-mono)',
              }}>{t}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function SkillBar({ skill, animated, delay, themeId }) {
  const isCyberpunk = themeId === 'cyberpunk'
  return (
    <div style={{
      background: 'var(--bg3)',
      border: '1px solid var(--border)',
      borderRadius: 'var(--radius)',
      padding: '14px 16px',
    }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: 18 }}>{techIcons[skill.name] || '🔧'}</span>
          <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--text)', fontFamily: 'var(--font-sans)' }}>
            {skill.name}
          </span>
        </div>
        <span style={{ fontSize: 11, fontFamily: 'var(--font-mono)', color: 'var(--accent)' }}>
          {isCyberpunk ? `${skill.level}%` : `${skill.level}%`}
        </span>
      </div>
      <div style={{
        height: 4,
        background: 'var(--border2)',
        borderRadius: 2,
        overflow: 'hidden',
      }}>
        <div style={{
          height: '100%',
          width: animated ? `${skill.level}%` : '0%',
          background: `linear-gradient(to right, var(--accent), var(--blue))`,
          borderRadius: 2,
          transition: `width 1s ease ${delay}ms`,
        }} />
      </div>
    </div>
  )
}
