import { CheckCircle, Pencil, Trash2 } from "lucide-react"

type AcoesDetalheProps = {
  onEditar: () => void;
  onEncerrar: () => void;
  onExcluir?: () => void;
  encerrando: boolean;
  excluindo: boolean;
  bloqueado: boolean;
};


const AcoesDetalhe = ({onEditar, onEncerrar, onExcluir, encerrando, excluindo, bloqueado}: AcoesDetalheProps) => {
  return (
     <section className="detalhe-validade__acoes">
        <button
          type="button"
          className="botao-acao botao-acao--editar"
          aria-label="Editar"
          title="Editar"
          onClick={onEditar}
          disabled={bloqueado}>
          <Pencil size={20} />
        </button>

        <button
          type="button"
          className="botao-acao botao-acao--confirmar"
          aria-label="Encerrar"
          title="Encerrar"
          onClick={onEncerrar}
          disabled={bloqueado || encerrando}>
          <CheckCircle size={20} />
        </button>

        <button
          type="button"
          className="botao-acao botao-acao--excluir"
          aria-label="Excluir"
          title="Excluir"
          disabled={bloqueado || excluindo}
          onClick={onExcluir}
        >
          <Trash2 size={20} />
        </button>
      </section>
  )
}

export default AcoesDetalhe