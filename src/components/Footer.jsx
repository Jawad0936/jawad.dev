import { personal } from '../data/portfolio'
import { useTheme } from '../themes/ThemeContext'

export default function Footer() {
  const { themeId } = useTheme()
  const isNaruto    = themeId === 'naruto'
  const isGot       = themeId === 'got'
  const isCyberpunk = themeId === 'cyberpunk'

  return (
    <footer style={{
      borderTop: '1px solid var(--border)',
      padding: '32px 24px',
      background: 'var(--bg2)',
    }}>
      <div style={{
        maxWidth: 1100,
        margin: '0 auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: 12,
      }}>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--muted)' }}>
          {isNaruto    ? '🍃 Built with chakra and Elixir · Hidden Leaf Village, Multan'
           : isGot     ? '⚔️  Forged in fire and Elixir · The Realm of Multan'
           : isCyberpunk ? '// BUILT_WITH: REACT + ELIXIR :: LOCATION: MULTAN.PK'
           : `Built with React + Elixir love · ${personal.location}`}
        </div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: 'var(--muted)' }}>
          {isNaruto    ? `© ${new Date().getFullYear()} ${personal.shortName} of the Hidden Leaf`
           : isGot     ? `© ${new Date().getFullYear()} ${personal.name}, Defender of the Backend`
           : isCyberpunk ? `// © ${new Date().getFullYear()} JAWAD.EXE`
           : `© ${new Date().getFullYear()} ${personal.name}`}
        </div>
        <div style={{ display: 'flex', gap: 16 }}>
          {Object.entries(personal.social).map(([name, url]) => (
            <a key={name} href={url} target="_blank" rel="noreferrer"
              style={{
                fontSize: 12,
                color: 'var(--muted)',
                textDecoration: 'none',
                fontFamily: 'var(--font-mono)',
                textTransform: 'capitalize',
                transition: 'color 0.15s',
              }}
              onMouseEnter={e => e.target.style.color = 'var(--accent)'}
              onMouseLeave={e => e.target.style.color = 'var(--muted)'}
            >
              {name}
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
