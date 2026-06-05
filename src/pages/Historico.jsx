import { useState } from 'react'
import { SlidersHorizontal } from 'lucide-react'
import { useApp } from '../context/AppContext'
import RegistroCard from '../components/RegistroCard'
import BottomNav from '../components/BottomNav'

const filtros = ['Hoje', 'Semana', 'Varrição', 'Capina', 'Roçada']

export default function Historico() {
  const { registros } = useApp()
  const [filtroAtivo, setFiltroAtivo] = useState('Hoje')

  const filtered = filtros.slice(2).includes(filtroAtivo)
    ? registros.filter(r => r.tipo.includes(filtroAtivo))
    : registros

  return (
    <div style={{ paddingBottom: 100 }}>
      <div style={{ background: 'var(--g)', padding: '10px 18px 14px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ fontSize: 15, fontWeight: 600, color: '#fff' }}>Meus registros</div>
          <button style={{ width: 32, height: 32, borderRadius: '50%', background: 'rgba(255,255,255,.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <SlidersHorizontal size={15} color="#fff" />
          </button>
        </div>
      </div>

      <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ display: 'flex', gap: 7, overflowX: 'auto', paddingBottom: 4 }}>
          {filtros.map(f => (
            <button key={f} onClick={() => setFiltroAtivo(f)}
              style={{ padding: '6px 14px', borderRadius: 20, border: '1px solid', fontSize: 11, fontWeight: 500, whiteSpace: 'nowrap', cursor: 'pointer', transition: 'all .2s', flexShrink: 0, borderColor: filtroAtivo === f ? 'var(--g)' : 'var(--border)', background: filtroAtivo === f ? 'var(--g)' : 'var(--card)', color: filtroAtivo === f ? '#fff' : 'var(--tm)' }}>
              {f}{f === 'Hoje' ? ` (${registros.length})` : ''}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          {filtered.map(r => <RegistroCard key={r.id} registro={r} />)}
          {filtered.length === 0 && (
            <div style={{ textAlign: 'center', padding: 40, color: 'var(--tl)', fontSize: 13 }}>Nenhum registro encontrado</div>
          )}
        </div>
      </div>
      <BottomNav />
    </div>
  )
}
