import { Link } from "react-router-dom"
import type { RegistroValidade } from "../../../../../../types/registroValidade.types"
import { ArrowLeft, Package } from "lucide-react"
import { obterTextoStatus } from "../../../../../../utils/validade/statusValidade"

interface CabecalhoDetalheProps{
    registro: RegistroValidade
}


const CabecalhoDetalhe = ({ registro }: CabecalhoDetalheProps ) => {
  return (
    <>
    <Link className="detalhe-validade__voltar" to="/">
        <ArrowLeft size={18} aria-hidden="true" />
        Voltar ao Início
      </Link>

      <header className="detalhe-validade__cabecalho">
        <div className="detalhe-validade__icone">
          <Package size={24} aria-hidden="true" />
        </div>

        <div className="detalhe-validade__titulo">
          <span className="detalhe-validade__sobretitulo">
            Detalhes do registro
          </span>
          <h1>{registro.produto.nome}</h1>
          <span className={`detalhe-validade__status detalhe-validade__status--${registro.validade}`}>
            {obterTextoStatus(registro)}
          </span>
        </div>
      </header>
      </>
  )
}

export default CabecalhoDetalhe