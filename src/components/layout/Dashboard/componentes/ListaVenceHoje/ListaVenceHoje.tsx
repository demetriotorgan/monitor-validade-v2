import { ArrowRight, Box, Clock3 } from 'lucide-react'
import './ListaVenceHoje.css'
import { produtos } from '../../dados.dashboard'
import { Link } from 'react-router-dom'

const ListaVenceHoje = () => {
  return (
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
  )
}

export default ListaVenceHoje