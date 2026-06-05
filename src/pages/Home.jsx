import { useNavigate } from 'react-router-dom'
import { Bell, Plus, FileText, Map } from 'lucide-react'
import { useApp } from '../context/AppContext'
import RegistroCard from '../components/RegistroCard'

export default function Home() {
  const { usuario, programacao, registros } = useApp()
  const navigate = useNavigate()
  const ultimos = registros.slice(0, 3)

  return (
    <div style={{ paddingBottom: 100 }}>
      {/* HEADER */}
      <div style={{ background: 'var(--g)', padding: '10px 18px 16px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div>
            <div style={{ fontSize: 11, color: 'rgba(255,255,255,.7)', fontWeight: 500 }}>Bom dia 👋</div>
            <div style={{ fontSize: 18, fontWeight: 700, color: '#fff' }}>{usuario.nome.split(' ')[0]}</div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <button style={{ width: 34, height: 34, borderRadius: '50%', background: 'rgba(255,255,255,.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Bell size={16} color="#fff" />
            </button>
            <div style={{ width: 34, height: 34, borderRadius: '50%', background: 'rgba(255,255,255,.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 700, color: '#fff', border: '2px solid rgba(255,255,255,.3)' }}>
              {usuario.iniciais}
            </div>
          </div>
        </div>
      </div>

      <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 14 }}>

        {/* CARD HOJE */}
        <div style={{ background: 'var(--g)', borderRadius: 'var(--r-lg)', padding: 16, color: '#fff', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', right: -20, top: -20, width: 100, height: 100, borderRadius: '50%', background: 'rgba(255,255,255,.06)' }} />
          <div style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.1em', color: 'rgba(255,255,255,.7)', marginBottom: 5 }}>Programação de hoje</div>
          <div style={{ fontSize: 18, fontWeight: 700, marginBottom: 3 }}>{programacao.setor}</div>
          <div style={{ fontSize: 12, color: 'rgba(255,255,255,.8)', marginBottom: 12 }}>{programacao.descricao} · {programacao.referencias}</div>
          <div style={{ display: 'flex', gap: 20 }}>
            {[['Trechos', programacao.trechos], ['Registrados', programacao.registrados], ['Pendentes', programacao.pendentes]].map(([label, val]) => (
              <div key={label}>
                <div style={{ fontSize: 20, fontWeight: 700 }}>{val}</div>
                <div style={{ fontSize: 10, color: 'rgba(255,255,255,.7)' }}>{label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* AÇÕES RÁPIDAS */}
        <div>
          <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 10 }}>Ação rápida</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <button
              onClick={() => navigate('/novo')}
              style={{ background: 'var(--g)', borderRadius: 'var(--r)', padding: '14px 16px', display: 'flex', alignItems: 'center', gap: 12, border: 'none', cursor: 'pointer', transition: 'transform .2s', boxShadow: '0 4px 16px rgba(29,158,117,.3)' }}
              onMouseDown={e => e.currentTarget.style.transform = 'scale(0.97)'}
              onMouseUp={e => e.currentTarget.style.transform = 'scale(1)'}
            >
              <div style={{ width: 36, height: 36, borderRadius: 10, background: 'rgba(255,255,255,.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Plus size={18} color="#fff" />
              </div>
              <div style={{ textAlign: 'left' }}>
                <div style={{ fontSize: 13, fontWeight: 600, color: '#fff' }}>Novo registro</div>
                <div style={{ fontSize: 11, color: 'rgba(255,255,255,.7)' }}>Apontar atividade no trecho</div>
              </div>
            </button>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              {[
                { icon: FileText, label: 'Histórico', sub: 'Ver registros', path: '/historico', bg: 'var(--bl)', ic: 'var(--blue)' },
                { icon: Map, label: 'Mapa', sub: 'Setores do dia', path: '/', bg: 'var(--al)', ic: 'var(--amber)' },
              ].map(item => (
                <button key={item.label} onClick={() => navigate(item.path)}
                  style={{ background: 'var(--card)', borderRadius: 'var(--r)', padding: 14, display: 'flex', flexDirection: 'column', gap: 8, border: '1.5px solid var(--border)', cursor: 'pointer', textAlign: 'left', transition: 'transform .2s' }}
                  onMouseDown={e => e.currentTarget.style.transform = 'scale(0.97)'}
                  onMouseUp={e => e.currentTarget.style.transform = 'scale(1)'}
                >
                  <div style={{ width: 36, height: 36, borderRadius: 10, background: item.bg, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    <item.icon size={18} color={item.ic} strokeWidth={1.8} />
                  </div>
                  <div style={{ fontSize: 12, fontWeight: 600 }}>{item.label}</div>
                  <div style={{ fontSize: 10, color: 'var(--tl)' }}>{item.sub}</div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* ÚLTIMOS REGISTROS */}
        <div>
          <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 10 }}>Últimos registros</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {ultimos.map(r => <RegistroCard key={r.id} registro={r} />)}
          </div>
        </div>

      </div>
    </div>
  )
}
