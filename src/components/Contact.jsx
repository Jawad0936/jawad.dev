import { useState } from 'react'
import { personal } from '../data/portfolio'
import { useTheme } from '../themes/ThemeContext'
import { SectionHeader } from './Projects'

export default function Contact() {
  const { themeId } = useTheme()
  const [copied, setCopied]   = useState(false)
  const isNaruto    = themeId === 'naruto'
  const isGot       = themeId === 'got'
  const isCyberpunk = themeId === 'cyberpunk'

  const copyEmail = () => {
    navigator.clipboard.writeText(personal.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const contactLinks = [
    { label: 'GitHub',     icon: '🐙', href: personal.social.github,     sub: 'Jawad0936' },
    { label: 'LinkedIn',   icon: '💼', href: personal.social.linkedin,    sub: 'jawad-ul-hassan' },
    { label: 'Medium',     icon: '✍️', href: personal.social.medium,      sub: '@jawad.ul.hassan2001' },
    { label: 'Freelancer', icon: '🔧', href: personal.social.freelancer,  sub: 'jawadulhassann' },
  ]

  return (
    <section id="contact" style={{ padding: '100px 24px', background: 'var(--bg)' }}>
      <div style={{ maxWidth: 700, margin: '0 auto', textAlign: 'center' }}>

        <SectionHeader
          label={isNaruto ? '🌿 Send a Messenger Bird' : isGot ? '🦅 Send a Raven' : isCyberpunk ? '// ESTABLISH_CONNECTION' : 'Contact'}
          sub={isNaruto ? 'I welcome any scroll from those who seek a skilled backend shinobi'
            : isGot ? 'A raven always finds its target — I shall reply before the moon rises'
            : isCyberpunk ? 'OPEN PORT 443 :: ACCEPTING INCOMING TRANSMISSIONS'
            : 'Open to internship opportunities, collaborations, and interesting conversations'}
        />

        {/* Pinterest CTA */}
        <div style={{
          margin: '40px 0',
          padding: 28,
          borderRadius: 'var(--radius)',
          background: 'linear-gradient(135deg, rgba(230,0,35,0.1) 0%, rgba(230,0,35,0.05) 100%)',
          border: '1px solid rgba(230,0,35,0.25)',
        }}>
          <div style={{ fontSize: 32, marginBottom: 12 }}>📌</div>
          <h3 style={{ fontSize: 20, color: 'var(--text)', fontFamily: 'var(--font-sans)', fontWeight: 600, margin: '0 0 10px' }}>
            {isNaruto ? 'Seeking a Mission at Pinterest Village'
              : isGot ? 'I Seek a Seat in Pinterest\'s Court'
              : isCyberpunk ? 'TARGET: PINTEREST_HQ'
              : 'Targeting Pinterest Backend Internship 2026'}
          </h3>
          <p style={{ fontSize: 14, color: 'var(--text2)', fontFamily: 'var(--font-sans)', lineHeight: 1.7, margin: '0 0 20px' }}>
            {isNaruto
              ? 'My dream is to prove myself at Pinterest — the most creative village in Silicon Valley. I have trained in Elixir, mastered the OTP scrolls, and built six S-rank missions that mirror their exact infrastructure.'
              : isGot
              ? 'I seek a place among the backend knights of Pinterest. I have forged six great works in Elixir and OTP that mirror the very systems they rely upon to serve hundreds of millions of souls.'
              : isCyberpunk
              ? 'SIX ELIXIR MODULES BUILT. PINTEREST ARCHITECTURE STUDIED. AWAITING DEPLOYMENT ORDER.'
              : 'I have built six Elixir projects that directly mirror Pinterest\'s production architecture — rate limiting, notification pipelines, distributed caching, circuit breakers, and a GraphQL API. I am ready.'}
          </p>
          <a href={`mailto:${personal.email}?subject=Pinterest Internship — Jawad&body=Hi Jawad, I came across your portfolio and wanted to reach out about the Pinterest backend internship.`}
            style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              padding: '12px 24px',
              borderRadius: 'var(--radius)',
              background: '#e60023',
              color: '#fff',
              fontFamily: 'var(--font-mono)',
              fontSize: 14,
              fontWeight: 600,
              textDecoration: 'none',
              transition: 'all 0.2s',
            }}>
            {isCyberpunk ? '// SEND_MESSAGE.exe' : isNaruto ? '🍃 Send a Scroll' : '→ Reach out about internship'}
          </a>
        </div>

        {/* Email */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 12,
          marginBottom: 40,
        }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 16, color: 'var(--text)' }}>
            {personal.email}
          </span>
          <button onClick={copyEmail} style={{
            background: copied ? 'var(--accent2)' : 'var(--bg2)',
            border: `1px solid ${copied ? 'var(--accent-border)' : 'var(--border2)'}`,
            borderRadius: 8,
            padding: '5px 12px',
            color: copied ? 'var(--accent)' : 'var(--muted)',
            fontFamily: 'var(--font-mono)',
            fontSize: 12,
            cursor: 'pointer',
            transition: 'all 0.2s',
          }}>
            {copied ? '✓ Copied!' : 'Copy'}
          </button>
        </div>

        {/* Social links */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: 12,
        }}>
          {contactLinks.map(link => (
            <SocialCard key={link.label} link={link} />
          ))}
        </div>

        {/* CV download */}
        <a href={personal.cv} target="_blank" rel="noreferrer"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: 8,
            marginTop: 32,
            padding: '12px 28px',
            borderRadius: 'var(--radius)',
            background: 'var(--accent)',
            color: '#0e0e10',
            fontFamily: 'var(--font-mono)',
            fontSize: 14,
            fontWeight: 600,
            textDecoration: 'none',
          }}>
          {isCyberpunk ? '// DOWNLOAD_CV.exe' : isNaruto ? '📜 Download Mission Record (CV)' : '↓ Download CV'}
        </a>
      </div>
    </section>
  )
}

function SocialCard({ link }) {
  const [hovered, setHovered] = useState(false)
  return (
    <a href={link.href} target="_blank" rel="noreferrer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        padding: '14px 18px',
        borderRadius: 'var(--radius)',
        background: 'var(--bg2)',
        border: `1px solid ${hovered ? 'var(--accent-border)' : 'var(--border)'}`,
        textDecoration: 'none',
        transition: 'all 0.2s',
        transform: hovered ? 'translateY(-2px)' : 'none',
      }}>
      <span style={{ fontSize: 22 }}>{link.icon}</span>
      <div>
        <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--text)', fontFamily: 'var(--font-sans)' }}>{link.label}</div>
        <div style={{ fontSize: 11, color: 'var(--muted)', fontFamily: 'var(--font-mono)', marginTop: 2 }}>{link.sub}</div>
      </div>
      <span style={{ marginLeft: 'auto', color: 'var(--muted)', fontSize: 12 }}>↗</span>
    </a>
  )
}
