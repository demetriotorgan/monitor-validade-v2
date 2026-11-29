import { Ban, Clock, TriangleExclamationPoint } from 'lucide-react'
import './ResumoDashboard.css'

interface ResumoDashboardProps {
  vencemHojeTotal: number;
  alertaTotal: number;
  vencidosTotal:number;
  carregandoVencemHoje: boolean;  
  carregandoAlerta:boolean;
  carregandoVencidos:boolean;
}

const ResumoDashboard = ({ vencemHojeTotal, carregandoVencemHoje, alertaTotal, carregandoAlerta, vencidosTotal, carregandoVencidos }: ResumoDashboardProps) => {
  return (
    <div className='resumo-dashboard'>
      <div className='venceHoje-dashboard'>
        <Clock />
        <small>Vence Hoje</small>
        <h1>{carregandoVencemHoje ? '...' : vencemHojeTotal}</h1>
      </div>
      <div className='emAlerta-dashboard'>
        <TriangleExclamationPoint />
        <small>Em Alerta</small>
        <h1>{carregandoAlerta ? '...' : alertaTotal}</h1>
      </div>
      <div className='vencido-dashboard'>
        <Ban />
        <small>Vencidos</small>
        <h1>{carregandoVencidos ? '...': vencidosTotal}</h1>
      </div>
    </div>
  )
}

export default ResumoDashboard