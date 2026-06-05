import { useState, useEffect } from 'react'
import { Wifi, Battery } from 'lucide-react'

export default function StatusBar() {
  const [hora, setHora] = useState('')

  useEffect(() => {
    const update = () => {
      setHora(new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }))
    }
    update()
    const i = setInterval(update, 10000)
    return () => clearInterval(i)
  }, [])

  return (
    <div style={{
      background: 'var(--g)', padding: '12px 20px 6px',
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
    }}>
      <span style={{ fontSize: 13, fontWeight: 600, color: '#fff', fontFamily: 'DM Mono, monospace' }}>
        {hora}
      </span>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <Wifi size={13} color="#fff" />
        <Battery size={13} color="#fff" />
      </div>
    </div>
  )
}
