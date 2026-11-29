import { Ban, Clock, TriangleExclamationPoint } from 'lucide-react'
import './ResumoDashboard.css'

const ResumoDashboard = () => {
  return (
    <div className='resumo-dashboard'>
        <div className='venceHoje-dashboard'>
          <Clock />
          <small>Vence Hoje</small>
          <h1>2</h1>
        </div>
        <div className='emAlerta-dashboard'>
          <TriangleExclamationPoint />
          <small>Em Alerta</small>
          <h1>5</h1>
        </div>
        <div className='vencido-dashboard'>
          <Ban />
          <small>Vencidos</small>
          <h1>0</h1>
        </div>
      </div>
  )
}

export default ResumoDashboard