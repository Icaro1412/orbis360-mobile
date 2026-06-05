import { User, Bell, WifiOff, Moon, HelpCircle, LogOut } from 'lucide-react'
import { useApp } from '../context/AppContext'
import BottomNav from '../components/BottomNav'

export default function Perfil() {
  const { usuario, registros } = useApp()
  const sync = registros.filter(r => r.status === 'sincronizado').length

  const opcoes = [
    { icon: Bell, label: 'Notificações', sub: 'Alertas e avisos' },
    { icon: WifiOff, label: 'Modo offline', sub: 'Funcionar sem internet' },
    { icon: Moon, label: 'Tema escuro', sub: 'Aparência do app' },
    { icon: HelpCircle, label: 'Ajuda', sub: 'Suporte e tutoriais' },
    { icon: LogOut, label: 'Sair', sub: 'Encerrar sessão', danger: true },
  ]

  return (
    <div style={{ paddingBottom: 100 }}>
      <div style={{ background: 'var(--g)', padding: '20px 18px 30px', textAlign: 'center' }}>
        <div style={{ width: 64, height: 64, borderRadius: '50%', background: 'rgba(255,255,255,.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 10px', fontSize: 22, fontWeight: 700, color: '#fff', border: '3px solid rgba(255,255,255,.3)' }}>
          {usuario.iniciais}
        </div>
        <div style={{ fontSize: 18, fontWeight: 700, color: '#fff' }}>{usuario.nome}</div>
        <div style={{ fontSize: 12, color: 'rgba(255,255,255,.7)', marginTop: 3 }}>{usuario.funcao}</div>
      </div>

      <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ background: 'var(--card)', borderRadius: 'var(--r)', padding: 14, border: '1px solid var(--border)' }}>
          {[['Matrícula', usuario.matricula], ['Equipe', usuario.equipe], ['Contrato', usuario.contrato]].map(([k, v]) => (
            <div key={k} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid var(--border)' }}>
              <span style={{ fontSize: 12, color: 'var(--tl)' }}>{k}</span>
              <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--text)', fontFamily: k === 'Matrícula' ? 'DM Mono, monospace' : 'inherit' }}>{v}</span>
            </div>
          ))}
        </div>

        <div style={{ background: 'var(--card)', borderRadius: 'var(--r)', padding: 14, border: '1px solid var(--border)' }}>
          <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.07em', color: 'var(--tl)', marginBottom: 12 }}>Resumo do mês</div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8 }}>
            {[['Registros', registros.length], ['Sync', sync], ['Fotos', registros.reduce((a,r) => a + r.fotos, 0)]].map(([label, val]) => (
              <div key={label} style={{ background: 'var(--g3)', borderRadius: 10, padding: '10px 8px', textAlign: 'center' }}>
                <div style={{ fontSize: 22, fontWeight: 700, color: 'var(--gd)' }}>{val}</div>
                <div style={{ fontSize: 10, color: 'var(--g)', marginTop: 3 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>

        <div style={{ background: 'var(--card)', borderRadius: 'var(--r)', border: '1px solid var(--border)', overflow: 'hidden' }}>
          {opcoes.map((op, i) => (
            <button key={op.label} style={{ width: '100%', display: 'flex', alignItems: 'center', gap: 12, padding: '13px 14px', borderBottom: i < opcoes.length - 1 ? '1px solid var(--border)' : 'none', background: 'none', border: 'none', borderBottom: i < opcoes.length - 1 ? '1px solid var(--border)' : 'none', cursor: 'pointer', textAlign: 'left' }}>
              <div style={{ width: 34, height: 34, borderRadius: 9, background: op.danger ? 'var(--rl)' : 'var(--g3)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <op.icon size={16} color={op.danger ? 'var(--red)' : 'var(--g)'} strokeWidth={1.8} />
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 13, fontWeight: 500, color: op.danger ? 'var(--red)' : 'var(--text)' }}>{op.label}</div>
                <div style={{ fontSize: 11, color: 'var(--tl)', marginTop: 1 }}>{op.sub}</div>
              </div>
            </button>
          ))}
        </div>
      </div>
      <BottomNav />
    </div>
  )
}
