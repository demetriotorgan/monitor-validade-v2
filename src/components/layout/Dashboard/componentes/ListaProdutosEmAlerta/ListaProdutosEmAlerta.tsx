import { AlertTriangle, ArrowRight, Box } from 'lucide-react'
import './ListaProdutosEmAlerta.css'
import { Link } from 'react-router-dom'
import type { RegistroValidade } from '../../../../../types/registroValidade.types'

interface ListaProdutoEmAlertaProps {
  produtosEmAlerta: RegistroValidade[];
  carregandoListaAlerta: boolean;
}

const ListaProdutosEmAlerta = ({ produtosEmAlerta, carregandoListaAlerta }: ListaProdutoEmAlertaProps) => {
  return (
    <section className="produtos-alerta" aria-labelledby="produtos-alerta-titulo">
      <header className="produtos-alerta__cabecalho">
        <AlertTriangle size={20} aria-hidden="true" />
        <h2 id="produtos-alerta-titulo">
          Em alerta <span>· {produtosEmAlerta.length} Produto(s)</span>
        </h2>
      </header>

      <ul className="produtos-alerta__lista">
        {carregandoListaAlerta ? (
          <li className="produtos-alerta__item" role="status">
            Carregando...
          </li>
        ) : produtosEmAlerta.length > 0 ? (
          produtosEmAlerta.map((produto) => (
            <li className="produtos-alerta__item" key={produto._id}>
              <Link
                  className="vence-hoje-card__item-link"
                  to={`/validade/${produto._id}`}>
              <span className="produtos-alerta__nome">                
                <Box className="produtos-alerta__icone-produto" size={18} aria-hidden="true" />
                {produto.produto.nome}
              </span>
              <span className="produtos-alerta__prazo">
                vence em {produto.dias_restantes}{' '}
                {produto.dias_restantes === 1 ? 'dia' : 'dias'}
              </span>
              </Link>
            </li>
          ))
        ) : (
          <li className="vence-hoje-card__item">
            Nenhum produto vence hoje.
          </li>
        )}
      </ul>

      <Link className="produtos-alerta__link" to="/monitoramento">
        <span>Ver todos os {produtosEmAlerta.length} em alerta</span>
        <ArrowRight size={18} aria-hidden="true" />
      </Link>
    </section>
  )
}

export default ListaProdutosEmAlerta