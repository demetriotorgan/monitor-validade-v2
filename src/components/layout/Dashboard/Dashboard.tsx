import { AlertTriangle, ArrowRight, Ban, Box, CalendarDays, Clock, Clock3, MessageCircle, ShoppingCart, TriangleExclamationPoint } from 'lucide-react'
import NavCard from '../Elementos/NavCard/NavCard'
import './Dashboard.css'
import { Link } from 'react-router-dom'

const produtos = [
  { id: 1, nome: 'Mussarela Fatiada 500g' },
  { id: 2, nome: 'Iogurte Natural' },
]

const produtosEmAlerta = [
  { id: 1, nome: 'Produto A', diasRestantes: 2 },
  { id: 2, nome: 'Produto B', diasRestantes: 3 },
  { id: 3, nome: 'Produto C', diasRestantes: 4 },
  { id: 4, nome: 'Produto D', diasRestantes: 5 },
  { id: 5, nome: 'Produto E', diasRestantes: 6 },
]

const Dashboard = () => {
  return (
    <div className='dashboard-painel'>
      <div className='header-dashboard'>
        <h3>Bom dia</h3>
        <p>Domingo, 29/11/2026 - Resumo do dia</p>
      </div>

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

      <section className="vence-hoje-card" aria-labelledby="vence-hoje-titulo">
        <header className="vence-hoje-card__cabecalho">
          <Clock3 size={20} aria-hidden="true" />
          <h2 id="vence-hoje-titulo">Vence hoje · {produtos.length}</h2>
        </header>

        <ul className="vence-hoje-card__lista">
          {produtos.map((produto) => (
            <li className="vence-hoje-card__item" key={produto.id}>
              <Box size={18} aria-hidden="true" />
              <span className="vence-hoje-card__nome">{produto.nome}</span>
              <span className="vence-hoje-card__status">vence hoje</span>
            </li>
          ))}
        </ul>

        <Link className="vence-hoje-card__link" to="/monitoramento">
          <span>Ver todos</span>
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </section>

      <section
        className="produtos-alerta"
        aria-labelledby="produtos-alerta-titulo"
      >
        <header className="produtos-alerta__cabecalho">
          <AlertTriangle size={20} aria-hidden="true" />
          <h2 id="produtos-alerta-titulo">
            Em alerta <span>· {produtosEmAlerta.length}</span>
          </h2>
        </header>

        <ul className="produtos-alerta__lista">
          {produtosEmAlerta.map((produto) => (
            <li className="produtos-alerta__item" key={produto.id}>
              <Box
                className="produtos-alerta__icone-produto"
                size={18}
                aria-hidden="true"
              />

              <span className="produtos-alerta__nome">{produto.nome}</span>
              <span className="produtos-alerta__prazo">
                vence em {produto.diasRestantes}{' '}
                {produto.diasRestantes === 1 ? 'dia' : 'dias'}
              </span>

              <span className="produtos-alerta__indicador" aria-hidden="true" />
            </li>
          ))}
        </ul>

        <Link className="produtos-alerta__link" to="/monitoramento">
          <span>Ver todos os {produtosEmAlerta.length} em alerta</span>
          <ArrowRight size={18} aria-hidden="true" />
        </Link>
      </section>

      <section
        className="confirmacao-boletim"
        aria-label="Confirmação do envio do boletim"
      >
        <MessageCircle
          className="confirmacao-boletim__icone"
          size={20}
          aria-hidden="true"
        />

        <p className="confirmacao-boletim__mensagem">
          Boletim de hoje enviado às 07:00 para 3 números no WhatsApp
        </p>
      </section>

      <NavCard
        nome='Monitorar validades'
        to='/monitoramento'
        variante='primaria'
        icone={Clock}
      />

      <NavCard
        nome='Cadastrar validade'
        to="/validade"
        variante='secundaria'
        icone={CalendarDays}
      />

      <NavCard
        nome='Cadastrar produto'
        to='/produtos'
        variante='secundaria'
        icone={ShoppingCart}
      />
    </div>
  )
}

export default Dashboard