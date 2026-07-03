import { experience, education } from '../data/portfolio'
import { useTheme } from '../themes/ThemeContext'
import { SectionHeader } from './Projects'

export default function Experience() {
  const { themeId } = useTheme()
  const isNaruto    = themeId === 'naruto'
  const isGot       = themeId === 'got'
  const isCyberpunk = themeId === 'cyberpunk'

  return (
    <section id="experience" style={{ padding: '100px 24px', background: 'var(--bg)' }}>
      <div style={{ maxWidth: 1100, margin: '0 auto' }}>

        <SectionHeader
          label={isNaruto ? '⚔️ Battle History' : isGot ? '📜 A Knight\'s Tale' : isCyberpunk ? '// WORK_LOG.TXT' : 'Experience'}
          sub={isNaruto ? 'Missions accomplished in the field, each one forging a stronger shinobi'
            : isGot ? 'The wars I have fought and the allegiances I have forged'
            : isCyberpunk ? 'EMPLOYMENT_HISTORY :: VERIFIED'
            : 'Where I\'ve worked and what I\'ve shipped'}
        />

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, marginTop: 48 }}>

          {/* Experience */}
          <div>
            <div style={{ fontSize: 11, color: 'var(--accent)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 20 }}>
              {isNaruto ? 'Missions' : isGot ? 'Service' : isCyberpunk ? '// JOBS' : 'Work'}
            </div>
            <div style={{ position: 'relative' }}>
              {/* Timeline line */}
              <div style={{
                position: 'absolute',
                left: 16, top: 24, bottom: 0,
                width: 1,
                background: 'linear-gradient(to bottom, var(--accent), transparent)',
              }} />
              {experience.map((job, i) => (
                <TimelineItem key={i} item={job} type="work" themeId={themeId} isLast={i === experience.length - 1} />
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <div style={{ fontSize: 11, color: 'var(--accent)', fontFamily: 'var(--font-mono)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 20 }}>
              {isNaruto ? 'Training' : isGot ? 'Schooling' : isCyberpunk ? '// EDUCATION' : 'Education'}
            </div>
            <div style={{ position: 'relative' }}>
              <div style={{
                position: 'absolute',
                left: 16, top: 24, bottom: 0,
                width: 1,
                background: 'linear-gradient(to bottom, var(--blue), transparent)',
              }} />
              {education.map((edu, i) => (
                <TimelineItem key={i} item={edu} type="edu" themeId={themeId} isLast={i === education.length - 1} />
              ))}
            </div>
          </div>

        </div>
      </div>

      <style>{`
        @media(max-width: 768px) {
          #experience > div > div:last-child {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </section>
  )
}

function TimelineItem({ item, type, themeId, isLast }) {
  const isWork      = type === 'work'
  const isCyberpunk = themeId === 'cyberpunk'

  return (
    <div style={{ display: 'flex', gap: 20, marginBottom: isLast ? 0 : 28 }}>
      {/* Dot */}
      <div style={{ flexShrink: 0, position: 'relative', zIndex: 1 }}>
        <div style={{
          width: 32, height: 32,
          borderRadius: isWork ? '50%' : 8,
          background: 'var(--bg2)',
          border: `2px solid ${isWork ? 'var(--accent)' : 'var(--blue)'}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: 14,
        }}>
          {isWork ? '💼' : '🎓'}
        </div>
      </div>

      {/* Content */}
      <div style={{
        background: 'var(--bg2)',
        border: '1px solid var(--border)',
        borderRadius: 'var(--radius)',
        padding: '16px 18px',
        flex: 1,
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: 8, marginBottom: 6 }}>
          <div>
            <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text)', fontFamily: 'var(--font-sans)' }}>
              {item.role || item.degree}
            </div>
            <div style={{ fontSize: 13, color: 'var(--accent)', fontFamily: 'var(--font-mono)', marginTop: 2 }}>
              {item.company || item.institution}
            </div>
          </div>
          <div style={{
            fontSize: 11, padding: '3px 8px',
            borderRadius: 6,
            background: 'var(--bg3)',
            border: '1px solid var(--border)',
            color: 'var(--muted)',
            fontFamily: 'var(--font-mono)',
            whiteSpace: 'nowrap',
          }}>
            {item.period}
          </div>
        </div>

        <p style={{ fontSize: 13, color: 'var(--text2)', lineHeight: 1.65, margin: '10px 0', fontFamily: 'var(--font-sans)' }}>
          {item.description}
        </p>

        {item.tags && (
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {item.tags.map(tag => (
              <span key={tag} style={{
                fontSize: 11, padding: '2px 8px',
                borderRadius: 4,
                background: 'var(--accent2)',
                border: '1px solid var(--accent-border)',
                color: 'var(--accent)',
                fontFamily: 'var(--font-mono)',
              }}>{tag}</span>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
