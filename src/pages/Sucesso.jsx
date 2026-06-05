import { useNavigate } from 'react-router-dom'
import { CheckCircle, RefreshCw } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function Sucesso() {
  const navigate = useNavigate()
  const { registros } = useApp()
  const ultimo = registros[0]
  const hora = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' })

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: 32, gap: 20, textAlign: 'center' }}>
      <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'var(--g3)', display: 'flex', alignItems: 'center', justifyContent: 'center', animation: 'popIn .4s cubic-bezier(.4,0,.2,1)' }}>
        <CheckCircle size={40} color="var(--g)" strokeWidth={1.5} />
      </div>

      <div>
        <div style={{ fontSize: 24, fontWeight: 700, color: 'var(--text)', marginBottom: 8 }}>Registro enviado!</div>
        <div style={{ fontSize: 13, color: 'var(--tm)', lineHeight: 1.6 }}>Atividade registrada com sucesso e sincronizada com o sistema.</div>
      </div>

      <div style={{ background: 'var(--g3)', borderRadius: 14, padding: '14px 18px', width: '100%', textAlign: 'left' }}>
        <div style={{ fontSize: 10, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.07em', color: 'var(--gd)', marginBottom: 8 }}>Resumo do registro</div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--gd)' }}>{ultimo?.tipo || 'Varrição Manual'}</div>
          <div style={{ fontSize: 12, color: 'var(--g)', fontFamily: 'DM Mono, monospace', fontWeight: 500 }}>{hora}</div>
        </div>
        <div style={{ fontSize: 11, color: 'var(--gd)', marginTop: 4 }}>
          {ultimo?.referencia} · {ultimo?.setor} · {ultimo?.fotos} fotos
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 12, color: 'var(--g)', fontWeight: 600 }}>
        <RefreshCw size={16} color="var(--g)" style={{ animation: 'spin 1.5s linear infinite' }} />
        Sincronizando com backoffice...
      </div>

      <button onClick={() => navigate('/')}
        style={{ background: 'var(--g)', border: 'none', borderRadius: 14, padding: '14px 24px', fontSize: 14, fontWeight: 700, color: '#fff', cursor: 'pointer', width: '100%', transition: 'transform .2s' }}
        onMouseDown={e => e.currentTarget.style.transform = 'scale(0.97)'}
        onMouseUp={e => e.currentTarget.style.transform = 'scale(1)'}
      >
        Voltar ao início
      </button>

      <style>{`
        @keyframes popIn { from { transform: scale(.5); opacity: 0 } to { transform: scale(1); opacity: 1 } }
        @keyframes spin { to { transform: rotate(360deg) } }
      `}</style>
    </div>
  )
}
