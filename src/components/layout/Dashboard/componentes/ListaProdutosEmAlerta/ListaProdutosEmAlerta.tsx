import { AlertTriangle, ArrowRight, Box } from 'lucide-react'
import './ListaProdutosEmAlerta.css'
import { produtosEmAlerta } from '../../dados.dashboard'
import { Link } from 'react-router-dom'

const ListaProdutosEmAlerta = () => {
  return (
       <section className="produtos-alerta" aria-labelledby="produtos-alerta-titulo">
        <header className="produtos-alerta__cabecalho">
          <AlertTriangle size={20} aria-hidden="true" />
          <h2 id="produtos-alerta-titulo">
            Em alerta <span>· {produtosEmAlerta.length}</span>
          </h2>
        </header>

        <ul className="produtos-alerta__lista">
          {produtosEmAlerta.map((produto) => (
            <li className="produtos-alerta__item" key={produto.id}>
              <Box className="produtos-alerta__icone-produto" size={18} aria-hidden="true"/>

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
  )
}

export default ListaProdutosEmAlerta