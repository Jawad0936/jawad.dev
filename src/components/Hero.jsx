import { useEffect, useState } from 'react'
import { personal } from '../data/portfolio'
import { useTheme } from '../themes/ThemeContext'

const roles = [
  'Backend Engineer',
  'Elixir Developer',
  'OTP Enthusiast',
  'Pinterest Internship Candidate',
]

export default function Hero() {
  const { themeId } = useTheme()
  const [roleIndex, setRoleIndex] = useState(0)
  const [displayed, setDisplayed] = useState('')
  const [typing, setTyping] = useState(true)

  useEffect(() => {
    const current = roles[roleIndex]
    let timeout

    if (typing) {
      if (displayed.length < current.length) {
        timeout = setTimeout(() => setDisplayed(current.slice(0, displayed.length + 1)), 60)
      } else {
        timeout = setTimeout(() => setTyping(false), 1800)
      }
    } else {
      if (displayed.length > 0) {
        timeout = setTimeout(() => setDisplayed(displayed.slice(0, -1)), 30)
      } else {
        setRoleIndex((roleIndex + 1) % roles.length)
        setTyping(true)
      }
    }

    return () => clearTimeout(timeout)
  }, [displayed, typing, roleIndex])

  const isNaruto    = themeId === 'naruto'
  const isGot       = themeId === 'got'
  const isCyberpunk = themeId === 'cyberpunk'

  return (
    <section id="about" style={{
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      padding: '80px 24px 60px',
      position: 'relative',
      overflow: 'hidden',
    }}>

      {/* Theme-specific background effects */}
      {isCyberpunk && <CyberpunkBg />}
      {isNaruto    && <NarutoBg />}
      {isGot       && <GotBg />}

      <div style={{ maxWidth: 1100, margin: '0 auto', width: '100%' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr auto',
          gap: 60,
          alignItems: 'center',
        }}>

          {/* Left — text */}
          <div>
            {/* Theme-specific label */}
            <div style={{
              fontFamily: 'var(--font-mono)',
              fontSize: 12,
              color: 'var(--accent)',
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              marginBottom: 16,
              opacity: 0.8,
            }}>
              {isNaruto    ? '🍃 Shinobi of the Backend Village'  :
               isGot       ? '⚔️  Lord of the Seven Stacks'        :
               isCyberpunk ? '⚡ NETRUNNER // SYSTEM ONLINE'       :
               '// available for internship · 2026'}
            </div>

            {/* Name */}
            <h1 style={{
              fontSize: 'clamp(36px, 6vw, 72px)',
              fontWeight: 700,
              fontFamily: 'var(--font-sans)',
              color: 'var(--text)',
              lineHeight: 1.1,
              margin: '0 0 16px',
              letterSpacing: isGot ? '0.04em' : '-0.02em',
            }}>
              {isNaruto    ? `${personal.shortName} of the Hidden Leaf` :
               isGot       ? `${personal.shortName}, The Builder`        :
               isCyberpunk ? personal.name.toUpperCase()                 :
               personal.name}
            </h1>

            {/* Typewriter role */}
            <div style={{
              fontSize: 'clamp(18px, 2.5vw, 28px)',
              fontFamily: 'var(--font-mono)',
              color: 'var(--accent)',
              marginBottom: 24,
              minHeight: 40,
            }}>
              {displayed}
              <span style={{ animation: 'blink 1s infinite', color: 'var(--accent)' }}>|</span>
            </div>

            {/* Bio */}
            <p style={{
              fontSize: 16,
              lineHeight: 1.75,
              color: 'var(--text2)',
              maxWidth: 580,
              marginBottom: 36,
              fontFamily: 'var(--font-sans)',
            }}>
              {isNaruto
                ? `My ninja way is writing clean, concurrent Elixir code. I've trained in the art of OTP, mastered the GenServer jutsu, and I'm ready to prove myself at Pinterest — the most visual village in Silicon Valley.`
                : isGot
                ? `A developer always pays his technical debt. I forge backends with Elixir and steel, build systems that survive the Long Night of production failures, and seek a seat at Pinterest's table.`
                : isCyberpunk
                ? `INITIALIZING... Backend engineer. Elixir specialist. OTP architect. Target: Pinterest internship. Current status: Building distributed systems that don't die. ETA: Soon.`
                : personal.bio}
            </p>

            {/* CTA buttons */}
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <a href={personal.social.github} target="_blank" rel="noreferrer"
                style={btnStyle('primary')}>
                {isNaruto ? '📜 My Scroll (GitHub)' :
                 isGot    ? '⚔️  The Armory (GitHub)' :
                 isCyberpunk ? '// GITHUB.EXE' :
                 '→ GitHub'}
              </a>
              <a href={personal.cv} target="_blank" rel="noreferrer"
                style={btnStyle('secondary')}>
                {isNaruto ? '🎖️ Mission Record (CV)' :
                 isGot    ? '📜 The Chronicle (CV)' :
                 isCyberpunk ? '// DOWNLOAD_CV.exe' :
                 'Download CV'}
              </a>
              <button onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                style={btnStyle('ghost')}>
                {isNaruto ? '🌿 Send a Messenger Bird' :
                 isGot    ? '🦅 Send a Raven' :
                 isCyberpunk ? '// PING ME' :
                 'Contact me'}
              </button>
            </div>

            {/* Pinterest badge */}
            <div style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 8,
              marginTop: 28,
              padding: '8px 14px',
              borderRadius: 'var(--radius)',
              background: 'rgba(230,0,35,0.1)',
              border: '1px solid rgba(230,0,35,0.25)',
              fontSize: 12,
              fontFamily: 'var(--font-mono)',
              color: '#ff4444',
            }}>
              <span>📌</span>
              <span>Targeting Pinterest Backend Internship 2026</span>
            </div>
          </div>

          {/* Right — photo */}
          <div style={{
            position: 'relative',
            flexShrink: 0,
          }}>
            <div style={{
              width: 200,
              height: 200,
              borderRadius: isGot ? 4 : isCyberpunk ? 0 : '50%',
              overflow: 'hidden',
              border: `3px solid var(--accent)`,
              boxShadow: isCyberpunk
                ? '0 0 30px rgba(255,0,110,0.5), 0 0 60px rgba(0,255,200,0.3)'
                : isNaruto
                ? '0 0 30px rgba(255,140,0,0.4)'
                : '0 0 0 8px var(--accent2)',
              position: 'relative',
            }}>
              <img
                src={personal.photo}
                alt={personal.name}
                style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                onError={e => {
                  e.target.style.display = 'none'
                  e.target.parentNode.style.background = 'var(--bg3)'
                  e.target.parentNode.innerHTML = `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;font-size:64px">👨‍💻</div>`
                }}
              />
              {isCyberpunk && (
                <div style={{
                  position: 'absolute', inset: 0,
                  background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,255,200,0.03) 2px, rgba(0,255,200,0.03) 4px)',
                  pointerEvents: 'none',
                }} />
              )}
            </div>

            {/* Floating tags */}
            <FloatingTag text="Elixir" top={-10} right={-20} delay={0} />
            <FloatingTag text="OTP"    top={60}  right={-40} delay={0.3} />
            <FloatingTag text="Pinterest Ready" bottom={20} left={-60} delay={0.6} />
          </div>

        </div>
      </div>

      <style>{`
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        @keyframes float { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-6px)} }
        @media(max-width:768px){
          #about > div > div { grid-template-columns: 1fr !important; }
          #about > div > div > div:last-child { display: none; }
        }
      `}</style>
    </section>
  )
}

function FloatingTag({ text, top, bottom, left, right, delay }) {
  return (
    <div style={{
      position: 'absolute',
      top, bottom, left, right,
      background: 'var(--bg2)',
      border: '1px solid var(--accent-border)',
      borderRadius: 20,
      padding: '4px 10px',
      fontSize: 11,
      fontFamily: 'var(--font-mono)',
      color: 'var(--accent)',
      whiteSpace: 'nowrap',
      animation: `float 3s ease-in-out ${delay}s infinite`,
    }}>
      {text}
    </div>
  )
}

function btnStyle(variant) {
  const base = {
    padding: '10px 20px',
    borderRadius: 'var(--radius)',
    fontSize: 14,
    fontFamily: 'var(--font-mono)',
    cursor: 'pointer',
    textDecoration: 'none',
    display: 'inline-flex',
    alignItems: 'center',
    gap: 6,
    transition: 'all 0.2s',
    border: '1px solid',
  }
  if (variant === 'primary') return { ...base, background: 'var(--accent)', color: '#0e0e10', borderColor: 'var(--accent)', fontWeight: 600 }
  if (variant === 'secondary') return { ...base, background: 'var(--accent2)', color: 'var(--accent)', borderColor: 'var(--accent-border)' }
  return { ...base, background: 'transparent', color: 'var(--text2)', borderColor: 'var(--border2)' }
}

// Theme-specific background decorations
function CyberpunkBg() {
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
      <div style={{ position: 'absolute', top: '20%', right: '10%', width: 300, height: 300, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,0,110,0.15) 0%, transparent 70%)' }} />
      <div style={{ position: 'absolute', bottom: '10%', left: '5%', width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle, rgba(0,255,200,0.1) 0%, transparent 70%)' }} />
      {[...Array(5)].map((_, i) => (
        <div key={i} style={{
          position: 'absolute',
          left: `${i * 22}%`, top: 0, bottom: 0,
          width: 1,
          background: 'linear-gradient(to bottom, transparent, rgba(0,255,200,0.05), transparent)',
        }} />
      ))}
    </div>
  )
}

function NarutoBg() {
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
      <div style={{ position: 'absolute', top: '15%', right: '5%', width: 350, height: 350, borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,140,0,0.08) 0%, transparent 70%)' }} />
      <div style={{ position: 'absolute', fontSize: 200, opacity: 0.03, top: '10%', right: '8%', color: 'var(--accent)', fontFamily: 'serif', lineHeight: 1 }}>忍</div>
    </div>
  )
}

function GotBg() {
  return (
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
      <div style={{ position: 'absolute', top: 0, right: '15%', width: 400, height: 400, background: 'radial-gradient(circle, rgba(180,150,80,0.06) 0%, transparent 70%)' }} />
    </div>
  )
}
