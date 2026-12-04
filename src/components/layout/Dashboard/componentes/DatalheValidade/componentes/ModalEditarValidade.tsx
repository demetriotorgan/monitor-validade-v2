import { useState, type FormEvent } from "react";
import { X } from "lucide-react";
import type { AtualizarValidadeDTO, ErroEdicaoAPI } from "../../../../../../types/editar.validade.types";
import "./ModalEditarValidade.css";

type ValorInicialForm = {
  data_iso: string;
  dias_antecedencia: number;
};

type CampoComErro = "data" | "alerta" | "geral";

type ErroLocal = {
  campo: CampoComErro;
  mensagem: string;
};

type ModalEditarValidadeProps = {
  aoFechar: () => void;
  aoConfirmar: (dto: AtualizarValidadeDTO) => Promise<void>;
  valorInicial: ValorInicialForm;
  salvando: boolean;
  erro: ErroEdicaoAPI | null;
};

const REGEX_DATA_ISO = /^\d{4}-\d{2}-\d{2}$/;

const ModalEditarValidade = ({
  aoFechar,
  aoConfirmar,
  valorInicial,
  salvando,
  erro,
}: ModalEditarValidadeProps) => {
  const [dataIso, setDataIso] = useState(valorInicial.data_iso);
  const [diasAntecedencia, setDiasAntecedencia] = useState(
    String(valorInicial.dias_antecedencia)
  );
  const [erroLocal, setErroLocal] = useState<ErroLocal | null>(null);

  // Edição limpa o erro local do campo correspondente (não o do backend).
  const aoMudarData = (valor: string) => {
    setDataIso(valor);
    if (erroLocal?.campo === "data") setErroLocal(null);
  };

  const aoMudarDias = (valor: string) => {
    setDiasAntecedencia(valor);
    if (erroLocal?.campo === "alerta") setErroLocal(null);
  };

  // Prioriza o erro do backend; senão, o erro de validação local.
  const mensagemCampo = (campo: CampoComErro): string | null => {
    if (erro?.campo === campo) return erro.mensagem;
    if (erroLocal?.campo === campo) return erroLocal.mensagem;
    return null;
  };

  const validar = (): AtualizarValidadeDTO | null => {
    if (!REGEX_DATA_ISO.test(dataIso)) {
      setErroLocal({ campo: "data", mensagem: "Informe uma data válida (AAAA-MM-DD)." });
      return null;
    }

    const dias = Number(diasAntecedencia);
    if (!Number.isInteger(dias) || dias <= 0) {
      setErroLocal({
        campo: "alerta",
        mensagem: "Informe um número inteiro maior que zero.",
      });
      return null;
    }

    return {
      data: { data_iso: dataIso },
      alerta: { dias_antecedencia: dias },
    };
  };

  const aoSubmeter = async (evento: FormEvent) => {
    evento.preventDefault();
    setErroLocal(null);

    const dto = validar();
    if (!dto) return;

    await aoConfirmar(dto);
  };

  // Estado terminal (JA_ENCERRADO / JA_VENCIDO) trava o formulário.
  const bloqueado = salvando || erro?.terminal === true;

  return (
    <div className="modal-overlay" role="presentation" onClick={aoFechar}>
      <div
        className="modal-editar-validade"
        role="dialog"
        aria-modal="true"
        aria-labelledby="titulo-modal-editar"
        onClick={(evento) => evento.stopPropagation()}
      >
        <header className="modal-cabecalho">
          <h2 id="titulo-modal-editar">Corrigir validade</h2>
          <button
            type="button"
            className="modal-fechar"
            onClick={aoFechar}
            aria-label="Fechar"
            disabled={salvando}
          >
            <X size={20} aria-hidden="true" />
          </button>
        </header>

        <form onSubmit={aoSubmeter} noValidate>
          <div className="modal-conteudo">
            <div className="campo-form">
              <label htmlFor="campo-data-iso">Data de validade</label>
              <input
                id="campo-data-iso"
                type="date"
                value={dataIso}
                onChange={(evento) => aoMudarData(evento.target.value)}
                disabled={bloqueado}
                aria-invalid={mensagemCampo("data") ? true : undefined}
              />
              {mensagemCampo("data") && (
                <p className="erro-campo" role="alert">
                  {mensagemCampo("data")}
                </p>
              )}
            </div>

            <div className="campo-form">
              <label htmlFor="campo-dias-antecipacao">
                Antecedência do alerta (dias)
              </label>
              <input
                id="campo-dias-antecipacao"
                type="number"
                min="1"
                step="1"
                inputMode="numeric"
                value={diasAntecedencia}
                onChange={(evento) => aoMudarDias(evento.target.value)}
                disabled={bloqueado}
                aria-invalid={mensagemCampo("alerta") ? true : undefined}
              />
              {mensagemCampo("alerta") && (
                <p className="erro-campo" role="alert">
                  {mensagemCampo("alerta")}
                </p>
              )}
            </div>

            {mensagemCampo("geral") && (
              <p className="erro-geral" role="alert">
                {mensagemCampo("geral")}
              </p>
            )}
          </div>

          <footer className="modal-rodape">
            <button className="modal-botao-cancelar" type="button" onClick={aoFechar} disabled={salvando}>
              Cancelar
            </button>
            <button type="submit" className="modal-botao-salvar" disabled={bloqueado}>
              {salvando ? "Salvando…" : "Salvar"}
            </button>
          </footer>
        </form>
      </div>
    </div>
  );
};

export default ModalEditarValidade;
