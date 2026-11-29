import './Monitoramento.css';
import { Calendar, Pencil, CheckCircle, Trash2, TriangleAlert, CalendarCheck2, PackageOpen } from 'lucide-react';
import type { RegistroValidade } from '../../../types/validade.types';
import { formatarDataIso } from '../../../utils/datas/formatarData';
import { useBuscarValidades } from '../../../hooks/useBuscarValidades';
import { COR_STATUS, LABEL_STATUS, type StatusFiltro } from '../../../types/monitoramento.types';
import Resultado from '../Mensagem/Resultado';
import Spinner from '../Spinner/Spinner';
import { MENSAGEM_VAZIO } from '../../../utils/statusMensagem/statusMensagem';


const Monitoramento = () => {
  const {
    registros,
    statusFiltro,
    setStatusFiltro,
    carregando,
    erro,
    encerrarRegistro,
    encerrandoId,
    resultado,
    fecharResultado,
    deletandoId,
    deletarRegistro } = useBuscarValidades();

  const handleEditar = (registro: RegistroValidade) => {
    console.log('Editar registro:', registro._id);
  };

  const handleDeletar = (registro: RegistroValidade) => {
    if (registro.validade === 'encerrado' || registro.validade === 'vencido') return;
    deletarRegistro(registro._id);
  };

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
                    onClick={() => handleEditar(registro)}
                  >
                    <Pencil size={18} />
                  </button>

                  <button
                    type="button"
                    title={estaBloqueado ? 'Registro vencido ou encerrado não pode ser encerrado' : 'Encerrar'}
                    disabled={estaBloqueado || estaEncerrandoAgora}
                    onClick={() => encerrarRegistro(registro._id)}
                  >
                    <CheckCircle size={18} />
                  </button>

                  <button
                    type="button"
                    title={estaBloqueado ? 'Registro vencido ou encerrado não pode ser excluído' : 'Deletar'}
                    disabled={estaBloqueado}
                    onClick={() => handleDeletar(registro)}
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </div>
            )
          }

          )}
      </div>
    </div>
  );
};

export default Monitoramento;
