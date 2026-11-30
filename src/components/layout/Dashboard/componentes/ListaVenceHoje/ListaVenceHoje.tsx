import './ListaVenceHoje.css'
import { ArrowRight, Box, Clock3 } from 'lucide-react'
import { Link } from 'react-router-dom'
import type { RegistroValidade } from '../../../../../types/registroValidade.types'

interface ListaVenceHojeProps {
  vencemHoje: RegistroValidade[];
  carregandoListaVenceHoje: boolean;
}

const ListaVenceHoje = ({ vencemHoje, carregandoListaVenceHoje }: ListaVenceHojeProps) => {
  return (
    <section className="vence-hoje-card" aria-labelledby="vence-hoje-titulo">
      <header className="vence-hoje-card__cabecalho">
        <Clock3 size={20} aria-hidden="true" />
        <h2 id="vence-hoje-titulo">Vence hoje · {vencemHoje.length} produto(s)</h2>
      </header>

      <ul className="vence-hoje-card__lista">
        {carregandoListaVenceHoje ? (
          <li className="vence-hoje-card__item" role="status">
            Carregando...
          </li>
        ) : vencemHoje.length > 0 ? (
          vencemHoje.map((produto) => (
            <li className="vence-hoje-card__item" key={produto._id}>
              <Link
                className="vence-hoje-card__item-link"
                to={`/validade/${produto._id}`}
              >
                <span className="vence-hoje-card__nome">
                  <Box className="produtos-venceHoje__icone-produto" size={18} aria-hidden="true" />
                  {produto.produto.nome}
                </span>
                <span className="vence-hoje-card__status">vence hoje</span>
              </Link>
            </li>
          ))
        ) : (
          <li className="vence-hoje-card__item">
            Nenhum produto vence hoje.
          </li>
        )}
      </ul>

      <Link className="vence-hoje-card__link" to="/monitoramento">
        <span>Ver todos</span>
        <ArrowRight size={18} aria-hidden="true" />
      </Link>
    </section>
  )
}

export default ListaVenceHoje