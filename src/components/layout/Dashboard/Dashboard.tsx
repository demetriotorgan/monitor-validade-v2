import './Dashboard.css'
import HeaderDashboard from './componentes/HeaderDashboard/HeaderDashboard'
import ResumoDashboard from './componentes/ResumoDashboard/ResumoDashboard'
import ListaVenceHoje from './componentes/ListaVenceHoje/ListaVenceHoje'
import ListaProdutosEmAlerta from './componentes/ListaProdutosEmAlerta/ListaProdutosEmAlerta'
import ConfirmacaoBoletim from './componentes/ConfirmacaoBoletim/ConfirmacaoBoletim'
import BotoesDashboard from './componentes/BotoesDashboard/BotoesDashboard'

import { useBuscarVencemHoje } from '../../../hooks/useBuscarVencemHoje'
import { useCallback, useEffect, useState } from 'react'
import { useBuscarProdutosEmAlerta } from '../../../hooks/useBuscarProdutosEmAlerta'
import { useBuscarVencidos } from '../../../hooks/useBuscarVencidos'
import { useLocation, useNavigate } from 'react-router-dom'
import type { ResultadoState } from '../../../types/monitoramento.types'
import Resultado from '../Mensagem/Resultado'

const Dashboard = () => {
  const { produtosVenceHoje, carregandoVencemHoje, buscarVencemHoje } = useBuscarVencemHoje();
  const { produtosEmAlerta, carregandoAlerta, buscarAlertas } = useBuscarProdutosEmAlerta();
  const { validadesVencidas, buscandoVencidos, buscarVencidos } = useBuscarVencidos();

   const location = useLocation();
  const navigate = useNavigate();

  const estadoInicial = location.state as ResultadoState | null;
  const [resultado, setResultado] = useState<ResultadoState | null>(estadoInicial);

  const fecharResultado = useCallback(() => {
    setResultado(null);
    navigate(location.pathname, { replace: true, state: null });
  }, [navigate, location.pathname]);

  useEffect(() => {
    void buscarVencemHoje();
    void buscarAlertas();
    void buscarVencidos();
  }, [buscarVencemHoje, buscarAlertas, buscarVencidos]);

  return (
    <div className='dashboard-painel'>  
    <Resultado
        mensagem={resultado?.mensagem ?? ''}
        tipo={resultado?.tipo ?? 'sucesso'}
        onClose={fecharResultado}
      />    
      <HeaderDashboard />
      <ResumoDashboard
        vencemHojeTotal={produtosVenceHoje.length}
        alertaTotal={produtosEmAlerta.length}
        vencidosTotal={validadesVencidas.length}
        carregandoVencemHoje={carregandoVencemHoje}
        carregandoAlerta={carregandoAlerta}
        carregandoVencidos={buscandoVencidos}
      />
      <ListaVenceHoje
        vencemHoje={produtosVenceHoje}
        carregandoListaVenceHoje={carregandoVencemHoje}
      />
      <ListaProdutosEmAlerta
        produtosEmAlerta={produtosEmAlerta}
        carregandoListaAlerta={carregandoAlerta}
      />
      <ConfirmacaoBoletim />
      <BotoesDashboard />
    </div>
  )
}

export default Dashboard