import { FileText, Camera, MapPin, CheckCircle, Clock } from 'lucide-react'

export default function RegistroCard({ registro }) {
  const sync = registro.status === 'sincronizado'

  return (
    <div style={{
      background: 'var(--card)', borderRadius: 'var(--r)', padding: '12px 14px',
      border: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: 8,
    }}>
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10, background: 'var(--g3)',
            display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
          }}>
            <FileText size={16} color="var(--g)" strokeWidth={1.8} />
          </div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>{registro.tipo}</div>
            <div style={{ fontSize: 10, color: 'var(--tl)', fontFamily: 'DM Mono, monospace', marginTop: 2 }}>
              {registro.hora} · Hoje
            </div>
          </div>
        </div>
        <span style={{
          fontSize: 10, fontWeight: 600, padding: '3px 9px', borderRadius: 10,
          background: sync ? 'var(--g3)' : 'var(--al)',
          color: sync ? 'var(--gd)' : 'var(--amber)',
          display: 'flex', alignItems: 'center', gap: 4,
        }}>
          {sync ? <CheckCircle size={10} /> : <Clock size={10} />}
          {sync ? 'Sincronizado' : 'Pendente'}
        </span>
      </div>

      <div style={{ display: 'flex', gap: 5, flexWrap: 'wrap' }}>
        {[registro.equipe, registro.referencia, registro.setor].map(tag => (
          <span key={tag} style={{
            fontSize: 10, fontWeight: 600, padding: '2px 8px', borderRadius: 7,
            background: 'var(--g3)', color: 'var(--gd)',
          }}>{tag}</span>
        ))}
      </div>

      <div style={{ fontSize: 11, color: 'var(--tm)', lineHeight: 1.4 }}>{registro.endereco}</div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 6, borderTop: '1px solid var(--border)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 10, color: 'var(--tl)' }}>
          <Camera size={11} />
          {registro.fotos} {registro.fotos === 1 ? 'foto' : 'fotos'}
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 3, fontSize: 10, color: 'var(--tl)', fontFamily: 'DM Mono, monospace' }}>
          <MapPin size={10} />
          {registro.gps}
        </div>
      </div>
    </div>
  )
}
