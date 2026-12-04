import { CheckCircle, Pencil, Trash2 } from "lucide-react"

type AcoesDetalheProps = {
  onEditar: () => void;
};


const AcoesDetalhe = ({onEditar}: AcoesDetalheProps) => {
  return (
     <section className="detalhe-validade__acoes">
        <button
          type="button"
          className="botao-acao botao-acao--editar"
          aria-label="Editar"
          title="Editar"
          onClick={onEditar}
        >
          <Pencil size={20} />
        </button>

        <button
          type="button"
          className="botao-acao botao-acao--confirmar"
          aria-label="Confirmar"
          title="Confirmar"
        >
          <CheckCircle size={20} />
        </button>

        <button
          type="button"
          className="botao-acao botao-acao--excluir"
          aria-label="Excluir"
          title="Excluir"
        >
          <Trash2 size={20} />
        </button>
      </section>
  )
}

export default AcoesDetalhe