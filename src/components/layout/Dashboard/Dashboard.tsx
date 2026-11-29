import './Dashboard.css'
import HeaderDashboard from './componentes/HeaderDashboard/HeaderDashboard'
import ResumoDashboard from './componentes/ResumoDashboard/ResumoDashboard'
import ListaVenceHoje from './componentes/ListaVenceHoje/ListaVenceHoje'
import ListaProdutosEmAlerta from './componentes/ListaProdutosEmAlerta/ListaProdutosEmAlerta'
import ConfirmacaoBoletim from './componentes/ConfirmacaoBoletim/ConfirmacaoBoletim'
import BotoesDashboard from './componentes/BotoesDashboard/BotoesDashboard'

const Dashboard = () => {
  return (
    <div className='dashboard-painel'>
      <HeaderDashboard />
      <ResumoDashboard />
      <ListaVenceHoje />
      <ListaProdutosEmAlerta />
      <ConfirmacaoBoletim />
      <BotoesDashboard />   
    </div>
  )
}

export default Dashboard