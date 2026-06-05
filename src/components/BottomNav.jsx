import { useNavigate, useLocation } from 'react-router-dom'
import { Home, FileText, Calendar, User, Plus } from 'lucide-react'

const items = [
  { icon: Home, label: 'Início', path: '/' },
  { icon: FileText, label: 'Registros', path: '/historico' },
  { icon: null, label: 'Registrar', path: '/novo' }, // central
  { icon: Calendar, label: 'Agenda', path: '/agenda' },
  { icon: User, label: 'Perfil', path: '/perfil' },
]

export default function BottomNav() {
  const navigate = useNavigate()
  const { pathname } = useLocation()

  return (
    <nav style={{
      position: 'fixed', bottom: 0, left: '50%', transform: 'translateX(-50%)',
      width: '100%', maxWidth: 430, background: 'var(--card)',
      borderTop: '1px solid var(--border)', display: 'flex',
      padding: '8px 0 20px', zIndex: 100,
    }}>
      {items.map((item, i) => {
        const isCenter = i === 2
        const isActive = pathname === item.path

        if (isCenter) return (
          <div key={i} style={{ flex: 1, display: 'flex', justifyContent: 'center', alignItems: 'flex-start' }}>
            <button
              onClick={() => navigate('/novo')}
              style={{
                width: 54, height: 54, borderRadius: '50%',
                background: 'var(--g)', display: 'flex', alignItems: 'center', justifyContent: 'center',
                marginTop: -20, boxShadow: '0 4px 20px rgba(29,158,117,.45)',
                border: '3px solid var(--bg)', transition: 'transform .2s',
              }}
              onMouseDown={e => e.currentTarget.style.transform = 'scale(0.93)'}
              onMouseUp={e => e.currentTarget.style.transform = 'scale(1)'}
            >
              <Plus size={24} color="#fff" strokeWidth={2.5} />
            </button>
          </div>
        )

        const Icon = item.icon
        return (
          <button
            key={i}
            onClick={() => navigate(item.path)}
            style={{
              flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center',
              gap: 4, padding: '4px 0', background: 'none', border: 'none', cursor: 'pointer',
            }}
          >
            <Icon size={20} color={isActive ? 'var(--g)' : 'var(--tl)'} strokeWidth={isActive ? 2.2 : 1.8} />
            <span style={{ fontSize: 9, color: isActive ? 'var(--g)' : 'var(--tl)', fontWeight: isActive ? 700 : 500 }}>
              {item.label}
            </span>
          </button>
        )
      })}
    </nav>
  )
}
