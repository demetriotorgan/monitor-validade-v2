import './Monitoramento.css';
import { Calendar, Pencil, CheckCircle, Trash2, TriangleAlert, CalendarCheck2, PackageOpen } from 'lucide-react';
import { formatarDataIso } from '../../../utils/datas/formatarData';
import { useBuscarValidades } from '../../../hooks/useBuscarValidades';
import { COR_STATUS, LABEL_STATUS, type ResultadoState, type StatusFiltro } from '../../../types/monitoramento.types';
import Resultado from '../Mensagem/Resultado';
import Spinner from '../Spinner/Spinner';
import { MENSAGEM_VAZIO } from '../../../utils/statusMensagem/statusMensagem';
import { useEncerrarValidade } from '../../../hooks/useEncerrarValidade';
import { useDeletarValidade } from '../../../hooks/useDeletarValidade';
import { useCallback, useEffect, useState } from 'react';
import { useEditarValidade } from '../../../hooks/useEditarValidade';
import type { RegistroValidade } from '../../../types/registroValidade.types';
import type { AtualizarValidadeDTO } from '../../../types/editar.validade.types';
import ModalEditarValidade from '../Dashboard/componentes/DatalheValidade/componentes/ModalEditarValidade';


const Monitoramento = () => {
const {registros, statusFiltro, setStatusFiltro, carregando, erro, recarregar} = useBuscarValidades();
const { encerrar, encerrandoId } = useEncerrarValidade();
const { deletar, deletandoId } = useDeletarValidade();

 // ← edit
  const { salvar, salvando, erro: erroEdicao, limparErro } = useEditarValidade();
  const [registroEmEdicao, setRegistroEmEdicao] = useState<RegistroValidade | null>(null);


const [resultado, setResultado] = useState<ResultadoState | null>(null);
const fecharResultado = useCallback(() => setResultado(null), []);

const aoEncerrar = async (id: string) => {
  if (!window.confirm('Deseja realmente encerrar este registro de validade?')) return;

  const desfecho = await encerrar(id);
  if (desfecho.sucesso) {
    setResultado({ mensagem: 'Registro encerrado com sucesso', tipo: 'sucesso' });
    await recarregar();
  } else {
    setResultado({ mensagem: desfecho.erro.mensagem, tipo: 'erro' });
    if (desfecho.erro.terminal) await recarregar(); // sincroniza: backend já mudou o status
  }
};

const aoDeletar = async (id: string) => {
  if (!window.confirm('Deseja realmente excluir este registro de validade?')) return;

  const desfecho = await deletar(id);
  if (desfecho.sucesso) {
    setResultado({ mensagem: 'Registro excluído com sucesso', tipo: 'sucesso' });
    await recarregar();
  } else {
    setResultado({ mensagem: desfecho.erro.mensagem, tipo: 'erro' });
    if (desfecho.erro.terminal) await recarregar();
  }
};

 // ← edit: abrir/fechar
  const abrirEdicao = useCallback((registro: RegistroValidade) => {
    limparErro();
    setRegistroEmEdicao(registro);
  }, [limparErro]);

  const fecharEdicao = useCallback(() => {
    setRegistroEmEdicao(null);
    limparErro();
  }, [limparErro]);

   const aoConfirmarEdicao = useCallback(async (dto: AtualizarValidadeDTO) => {
    if (!registroEmEdicao) return;

    const dados = await salvar(registroEmEdicao._id, dto);
    if (dados) {
      setRegistroEmEdicao(null);
      limparErro();
      setResultado({ mensagem: 'Validade corrigida com sucesso.', tipo: 'sucesso' });
      await recarregar();
    }
    // falha: mantém modal aberto → `erroEdicao` renderiza no campo correto
  }, [salvar, registroEmEdicao, limparErro, recarregar]);

    // ← edit: erro terminal sincroniza a lista
  useEffect(() => {
    if (erroEdicao?.terminal) {
      void recarregar();
    }
  }, [erroEdicao?.terminal, recarregar]);

  return (
    <div className="monitoramento">
      <header className="monitoramento-cabecalho">
        <Calendar />
        <h1 className="monitoramento-titulo">Monitorar Validades</h1>
      </header>

      <Resultado
        mensagem={resultado?.mensagem ?? ''}
        tipo={resultado?.tipo ?? 'sucesso'}
        onClose={fecharResultado}
      />

      <div className="monitoramento-filtros">
        <label htmlFor="filtro-status">Filtrar por status:</label>
        <select
          id="filtro-status"
          value={statusFiltro}
          onChange={(e) => setStatusFiltro(e.target.value as StatusFiltro)}
        >
          <option value="espera">ESPERA</option>
          <option value="alerta">ALERTA</option>
          <option value="vencido">VENCIDO</option>
          <option value="encerrado">ENCERRADO</option>
        </select>
      </div>

      <Spinner loading={carregando || encerrandoId !== null || deletandoId !== null} />

      {erro && <p className="erro">{erro}</p>}

      <div className="monitoramento-lista">
        {!carregando && !erro && registros.length === 0 && (
          <div className="monitoramento-vazio">
            {statusFiltro === 'vencido' || statusFiltro === 'alerta' ? (
              <CalendarCheck2 size={48} />
            ) : (
              <PackageOpen size={48} />
            )}
            <h3>{MENSAGEM_VAZIO[statusFiltro].titulo}</h3>
            <p>{MENSAGEM_VAZIO[statusFiltro].descricao}</p>
          </div>
        )}

        {!carregando &&
          registros.map((registro) => {
            //1. A regra: usa status atual do registro
            const estaBloqueado = registro.validade === 'encerrado' || registro.validade === 'vencido';
            const estaEncerrandoAgora = encerrandoId === registro._id;
            const venceHoje = registro.dias_restantes === 0;

            return (
              <div
                key={registro._id}
                className={`registro-card ${venceHoje ? 'registro-card--vence-hoje' : ''}`}
              >
                <div className="registro-conteudo">
                  <span
                    className="registro-status"
                    style={{ color: COR_STATUS[registro.validade] }}
                  >
                    {venceHoje && <TriangleAlert size={14} />}
                    {LABEL_STATUS[registro.validade]}
                  </span>

                  <h3 className="registro-nome">{registro.produto.nome}</h3>

                  <div className="registro-meta">
                    <span>{formatarDataIso(registro.data.data_iso)}</span>
                    <span>
                      {registro.dias_restantes === null
                        ? 'Sem prazo'
                        : venceHoje
                          ? 'Vence hoje'
                          : `${registro.dias_restantes} dias restantes`}
                    </span>
                  </div>
                </div>

                <div className="registro-acoes">
                  <button
                    type="button"
                    title={estaBloqueado ? 'Registro vencido ou encerrado não pode ser editado' : 'Editar'}
                    disabled={estaBloqueado}   
                    onClick={() => abrirEdicao(registro)} // ← edit                 
                  >
                    <Pencil size={18} />
                  </button>

                  <button
                    type="button"
                    title={estaBloqueado ? 'Registro vencido ou encerrado não pode ser encerrado' : 'Encerrar'}
                    disabled={estaBloqueado || estaEncerrandoAgora}
                    onClick={() => aoEncerrar(registro._id)}
                  >
                    <CheckCircle size={18} />
                  </button>

                  <button
                    type="button"
                    title={estaBloqueado ? 'Registro vencido ou encerrado não pode ser excluído' : 'Deletar'}
                    disabled={estaBloqueado}
                    onClick={() => aoDeletar(registro._id)}
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            )
          }

          )}
      </div>
          {registroEmEdicao && (
        <ModalEditarValidade
          key={registroEmEdicao._id} // garante remount ao trocar de registro
          aoFechar={fecharEdicao}
          aoConfirmar={aoConfirmarEdicao}
          valorInicial={{
            data_iso: registroEmEdicao.data.data_iso,
            dias_antecedencia: registroEmEdicao.alerta.dias_antecedencia,
          }}
          salvando={salvando}
          erro={erroEdicao}
        />
      )}
    </div>
  );
};

export default Monitoramento;
