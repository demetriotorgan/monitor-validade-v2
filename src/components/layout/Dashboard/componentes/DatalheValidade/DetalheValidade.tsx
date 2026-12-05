import { useNavigate, useParams } from 'react-router-dom';
import { CalendarDays, Clock3, QrCode } from 'lucide-react';
import './DetalheValidade.css';

import { formatarDataHora, formatarDataIso } from '../../../../../utils/datas/formatarData';
import { useDetalheValidade } from '../../../../../hooks/useDetalheValidade';
import EstadosDetalhe from './componentes/EstadosDetalhe';
import CabecalhoDetalhe from './componentes/CabecalhoDetalhe';
import AcoesDetalhe from './componentes/AcoesDetalhe';
import CardDetalhe from './componentes/CardDetalhe';
import CampoDetalhe from './componentes/CampoDetalhe';
import { useEditarValidade } from '../../../../../hooks/useEditarValidade';
import { useState } from 'react';
import type { AtualizarValidadeDTO } from '../../../../../types/editar.validade.types';
import ModalEditarValidade from './componentes/ModalEditarValidade';
import type { ResultadoState } from '../../../../../types/monitoramento.types';
import { useEncerrarValidade } from '../../../../../hooks/useEncerrarValidade';

import Spinner from '../../../Spinner/Spinner';
import Resultado from '../../../Mensagem/Resultado';
import { useDeletarValidade } from '../../../../../hooks/useDeletarValidade';


const DetalheValidade = () => {
  const { registroId } = useParams<{ registroId: string }>();
  const { registro, carregando, erro, recarregar } = useDetalheValidade(registroId);
  const { salvar, salvando, erro: erroEditar, limparErro } = useEditarValidade()

  const { encerrar, encerrandoId, encerrandoValidade } = useEncerrarValidade();
  
  const { deletar, deletandoId } = useDeletarValidade();  
  const excluindo = deletandoId === registroId;
  const excluindoValidade = deletandoId !== null; // para o Spinner

  const navigate = useNavigate();

  const [modalAberto, setModalAberto] = useState(false);

  const [resultado, setResultado] = useState<ResultadoState | null>(null);

  if (carregando || erro || !registro || !registroId) {
    return <EstadosDetalhe carregando={carregando} erro={erro} />;
  }

  const abrirModal = () => {
    limparErro();
    setModalAberto(true);
  }

  const fecharModal = () => {
    limparErro();
    setModalAberto(false);
  }

  const aoConfirmar = async (dto: AtualizarValidadeDTO) => {
    const dados = await salvar(registroId, dto);

    if (dados) {
      fecharModal();
      await recarregar(); // refaz o GET para o detalhe exibir os valores atualizados
    }
    // se dados === null, o erro já está no state e o modal continua aberto
  };

  const fecharResultado = () => setResultado(null);

  //---Encerramento de validade
  const aoEncerrar = async (id: string) => {
    if (!window.confirm('Deseja realmente encerrar este registro de validade?')) return;

    const desfecho = await encerrar(id);

    if (desfecho.sucesso) {
      navigate('/', {
        state: { mensagem: 'Registro encerrado com sucesso', tipo: 'sucesso' },
      });
    } else {
      setResultado({ mensagem: desfecho.erro.mensagem, tipo: 'erro' });
      if (desfecho.erro.terminal) await recarregar();
    }
  };

  const estaBloqueado = registro.validade === 'encerrado' || registro.validade === 'vencido';
  const encerrando = encerrandoId === registroId;

  // ---Excluindo Registro
  const aoExcluir = async (id: string) => {
  if (!window.confirm('Deseja realmente excluir este registro de validade? Esta ação não pode ser desfeita.')) return;

  const desfecho = await deletar(id);

  if (desfecho.sucesso) {
    navigate('/', {
      state: { mensagem: 'Registro excluído com sucesso', tipo: 'sucesso' },
    });
  } else {
    setResultado({ mensagem: desfecho.erro.mensagem, tipo: 'erro' });
    if (desfecho.erro.terminal) await recarregar();
  }
};


  return (
    <main className="detalhe-validade">

      <Spinner loading={encerrandoValidade || excluindoValidade} />

      <Resultado
        mensagem={resultado?.mensagem ?? ''}
        tipo={resultado?.tipo ?? 'erro'}
        onClose={fecharResultado}
      />

      <CabecalhoDetalhe registro={registro} />

      <AcoesDetalhe
        onEditar={abrirModal}
        onEncerrar={() => aoEncerrar(registroId)}
        onExcluir={() => aoExcluir(registroId)}
        excluindo={excluindo}
        encerrando={encerrando}
        bloqueado={estaBloqueado}
      />

      <CardDetalhe id="dados-produto" titulo="Produto">
        <CampoDetalhe rotulo="Nome do produto" valor={registro.produto.nome} />
        <CampoDetalhe
          rotulo="Código de barras"
          icone={<QrCode size={15} aria-hidden="true" />}
          valor={registro.produto.codigoBarras || 'Não informado'}
        />
        <CampoDetalhe
          rotulo="ID do Produto"
          valor={registro.produto._id_produto}
          amplo
          tipoValor="id"
        />
      </CardDetalhe>

      <CardDetalhe id="dados-validade" titulo="Validade e Alertas">
        <CampoDetalhe
          rotulo="Data de validade"
          icone={<CalendarDays size={15} aria-hidden="true" />}
          valor={formatarDataIso(registro.data.data_iso)}
        />
        <CampoDetalhe rotulo="Vence hoje" valor={registro.venceHoje ? 'Sim' : 'Não'} />
        <CampoDetalhe
          rotulo="Antecedência do alerta"
          valor={`${registro.alerta.dias_antecedencia} dias`}
        />
        <CampoDetalhe
          rotulo="Início do período de alerta"
          valor={formatarDataIso(registro.data_inicio_alerta)}
        />
        <CampoDetalhe
          rotulo="Último envio de alerta"
          icone={<Clock3 size={15} aria-hidden="true" />}
          valor={formatarDataHora(registro.alerta.ultimo_envio_em)}
          amplo
        />

        {registro.dias_restantes !== null && (
          <CampoDetalhe rotulo="Dias restantes" valor={registro.dias_restantes} />
        )}

        <CampoDetalhe
          rotulo="Dentro do período de alerta"
          valor={registro.dentro_do_periodo_alerta ? 'Sim' : 'Não'}
          amplo
        />
      </CardDetalhe>

      <CardDetalhe id="dados-registro" titulo="Informações do registro">
        <CampoDetalhe rotulo="ID do registro" valor={registro._id} amplo tipoValor="id" />
        <CampoDetalhe rotulo="Criado em" valor={formatarDataHora(registro.criadoEm)} />
        <CampoDetalhe rotulo="Atualizado em" valor={formatarDataHora(registro.atualizadoEm)} />
      </CardDetalhe>

      {modalAberto && (
        <ModalEditarValidade
          aoFechar={fecharModal}
          aoConfirmar={aoConfirmar}
          valorInicial={{
            data_iso: registro.data.data_iso,              // ← canonical, NÃO data_original
            dias_antecedencia: registro.alerta.dias_antecedencia,
          }}
          salvando={salvando}
          erro={erroEditar}
        />
      )}
    </main>
  );
};

export default DetalheValidade;
