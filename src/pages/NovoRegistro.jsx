import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { ChevronLeft, Camera, MapPin, CheckCircle } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { tiposServico } from '../data/mockData'

export default function NovoRegistro() {
  const navigate = useNavigate()
  const { addRegistro } = useApp()
  const [tipo, setTipo] = useState('Varrição')
  const [endereco, setEndereco] = useState('R. Matilde Barnabé Ferreira Leite, 480')
  const [referencia, setReferencia] = useState('CCE0047')
  const [setor, setSetor] = useState('Setor 02')
  const [obs, setObs] = useState('')
  const [fotos, setFotos] = useState(2)

  function handleSubmit() {
    addRegistro({ tipo: tipo + ' Manual', endereco, referencia, setor, obs, fotos })
    navigate('/sucesso')
  }

  const Section = ({ title, children }) => (
    <div style={{ background: 'var(--card)', borderRadius: 'var(--r)', padding: 14, display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ fontSize: 11, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '.07em', color: 'var(--tl)', paddingBottom: 8, borderBottom: '1px solid var(--border)' }}>{title}</div>
      {children}
    </div>
  )

  const Field = ({ label, children }) => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
      <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--tm)' }}>{label}</div>
      {children}
    </div>
  )

  const inputStyle = { background: 'var(--bg)', border: '1.5px solid var(--border)', borderRadius: 10, padding: '10px 12px', fontSize: 13, color: 'var(--text)', width: '100%', outline: 'none', transition: 'border-color .2s' }

  return (
    <div style={{ paddingBottom: 40 }}>
      {/* HEADER */}
      <div style={{ background: 'var(--g)', padding: '10px 18px 14px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <button onClick={() => navigate(-1)} style={{ width: 32, height: 32, borderRadius: '50%', background: 'rgba(255,255,255,.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <ChevronLeft size={18} color="#fff" strokeWidth={2.5} />
          </button>
          <div style={{ fontSize: 15, fontWeight: 600, color: '#fff' }}>Novo Registro</div>
          <div style={{ width: 32 }} />
        </div>
      </div>

      <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 10 }}>

        <Section title="Tipo de serviço">
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7 }}>
            {tiposServico.map(t => (
              <button key={t} onClick={() => setTipo(t)}
                style={{ padding: '7px 14px', borderRadius: 20, border: '1.5px solid', fontSize: 12, fontWeight: 500, transition: 'all .2s', cursor: 'pointer', borderColor: tipo === t ? 'var(--g)' : 'var(--border)', background: tipo === t ? 'var(--g)' : 'var(--card)', color: tipo === t ? '#fff' : 'var(--tm)' }}>
                {t}
              </button>
            ))}
          </div>
        </Section>

        <Section title="Localização">
          <Field label="Endereço">
            <input style={inputStyle} value={endereco} onChange={e => setEndereco(e.target.value)} />
          </Field>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, background: 'var(--bl)', borderRadius: 10, padding: '9px 12px' }}>
            <MapPin size={15} color="var(--blue)" strokeWidth={2} />
            <div style={{ flex: 1, fontSize: 11, color: 'var(--blue)', fontWeight: 500 }}>GPS capturado automaticamente</div>
            <div style={{ fontSize: 10, color: 'var(--blue)', fontFamily: 'DM Mono, monospace' }}>-23.089</div>
          </div>
          <Field label="Referência e Setor">
            <div style={{ display: 'flex', gap: 8 }}>
              <input style={{ ...inputStyle, flex: 1, fontFamily: 'DM Mono, monospace', fontWeight: 500, color: 'var(--gd)' }} value={referencia} onChange={e => setReferencia(e.target.value)} />
              <input style={{ ...inputStyle, flex: 1 }} value={setor} onChange={e => setSetor(e.target.value)} />
            </div>
          </Field>
        </Section>

        <Section title="Fotos do serviço">
          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
            {Array.from({ length: fotos }).map((_, i) => (
              <div key={i} style={{ width: 72, height: 60, borderRadius: 10, background: i % 2 === 0 ? 'linear-gradient(135deg,#a8d5b0,#6dbf82)' : 'linear-gradient(135deg,#b2dfdb,#80cbc4)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <CheckCircle size={18} color="rgba(255,255,255,.8)" />
              </div>
            ))}
            {fotos < 4 && (
              <button onClick={() => setFotos(f => f + 1)}
                style={{ width: 72, height: 60, borderRadius: 10, border: '2px dashed var(--border)', background: 'none', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 4, cursor: 'pointer' }}>
                <Camera size={18} color="var(--tl)" strokeWidth={1.5} />
                <span style={{ fontSize: 9, color: 'var(--tl)', fontWeight: 500 }}>Câmera</span>
              </button>
            )}
          </div>
        </Section>

        <Section title="Observações">
          <textarea style={{ ...inputStyle, height: 80, resize: 'none', lineHeight: 1.5 }} placeholder="Descreva o serviço realizado..." value={obs} onChange={e => setObs(e.target.value)} />
        </Section>

        <button onClick={handleSubmit}
          style={{ background: 'var(--g)', border: 'none', borderRadius: 14, padding: 15, fontSize: 14, fontWeight: 700, color: '#fff', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8, boxShadow: '0 4px 20px rgba(29,158,117,.35)', transition: 'transform .2s' }}
          onMouseDown={e => e.currentTarget.style.transform = 'scale(0.97)'}
          onMouseUp={e => e.currentTarget.style.transform = 'scale(1)'}
        >
          <CheckCircle size={18} />
          Registrar atividade
        </button>

      </div>
    </div>
  )
}
