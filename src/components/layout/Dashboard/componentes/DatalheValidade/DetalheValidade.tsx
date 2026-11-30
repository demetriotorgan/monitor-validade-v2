import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, CalendarDays, Clock3, Package, QrCode } from 'lucide-react';
import './DetalheValidade.css';

import type {
  RegistroValidade,
  RespostaValidadeIndividual,
} from '../../../../../types/registroValidade.types';
import api from '../../../../../services/api';
import Spinner from '../../../Spinner/Spinner';

const statusTexto: Record<RegistroValidade['validade'], string> = {
  espera: 'Aguardando período de alerta',
  alerta: 'Em período de alerta',
  vencido: 'Vencido',
  encerrado: 'Encerrado',
};

const formatarDataHora = (valor?: string) => {
  if (!valor) return 'Não informado';

  const data = new Date(valor);

  if (Number.isNaN(data.getTime())) return 'Não informado';

  return new Intl.DateTimeFormat('pt-BR', {
    dateStyle: 'short',
    timeStyle: 'short',
  }).format(data);
};

const formatarData = (valor?: string) => {
  if (!valor) return 'Não informado';

  // Trata datas YYYY-MM-DD sem deslocamento de fuso horário.
  const partes = valor.split('-');

  if (partes.length === 3) {
    const [ano, mes, dia] = partes;
    return `${dia}/${mes}/${ano}`;
  }

  return valor;
};

const DetalheValidade = () => {
  const { registroId } = useParams<{ registroId: string }>();
  const [registro, setRegistro] = useState<RegistroValidade | null>(null);
  const [carregando, setCarregando] = useState(true);
  const [erro, setErro] = useState<string | null>(null);

  useEffect(() => {
    if (!registroId) {
      setErro('Identificador do registro não informado.');
      setCarregando(false);
      return;
    }

    let ativo = true;

    const buscarRegistro = async () => {
      try {
        setCarregando(true);
        setErro(null);

        const resposta = await api.get<RespostaValidadeIndividual>(
          `/validade/${registroId}`,
        );

        if (ativo) {
          setRegistro(resposta.data.dados);
        }
      } catch (error) {
        console.error('Erro ao carregar os detalhes do registro:', error);

        if (ativo) {
          setErro('Não foi possível carregar os detalhes do registro.');
        }
      } finally {
        if (ativo) {
          setCarregando(false);
        }
      }
    };

    buscarRegistro();

    return () => {
      ativo = false;
    };
  }, [registroId]);

  if (carregando) {
    return (
      <Spinner loading={carregando} />
    );
  }

  if (erro) {
    return (
      <main className="detalhe-validade">
        <Link className="detalhe-validade__voltar" to="/monitoramento">
          <ArrowLeft size={18} aria-hidden="true" />
          Voltar ao monitoramento
        </Link>
        <p className="detalhe-validade__mensagem detalhe-validade__mensagem--erro" role="alert">
          {erro}
        </p>
      </main>
    );
  }

  if (!registro) {
    return (
      <main className="detalhe-validade">
        <Link className="detalhe-validade__voltar" to="/monitoramento">
          <ArrowLeft size={18} aria-hidden="true" />
          Voltar ao monitoramento
        </Link>
        <p className="detalhe-validade__mensagem">
          Registro não encontrado.
        </p>
      </main>
    );
  }

  return (
    <main className="detalhe-validade">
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
            {registro.venceHoje ? 'Vence Hoje' : statusTexto[registro.validade]}
          </span>
        </div>
      </header>

      <section className="detalhe-validade__card" aria-labelledby="dados-produto">
        <h2 id="dados-produto" className="detalhe-validade__secao-titulo">
          Produto
        </h2>

        <div className="detalhe-validade__grade">
          <div className="detalhe-validade__campo">
            <span className="detalhe-validade__rotulo">Nome do produto</span>
            <span className="detalhe-validade__valor">{registro.produto.nome}</span>
          </div>

          <div className="detalhe-validade__campo">
            <span className="detalhe-validade__rotulo">
              <QrCode size={15} aria-hidden="true" />
              Código de barras
            </span>
            <span className="detalhe-validade__valor">
              {registro.produto.codigoBarras || 'Não informado'}
            </span>
          </div>

          <div className="detalhe-validade__campo detalhe-validade__campo--amplo">
            <span className="detalhe-validade__rotulo">ID do produto</span>
            <span className="detalhe-validade__valor detalhe-validade__valor--id">
              {registro.produto._id_produto}
            </span>
          </div>
        </div>
      </section>

      <section className="detalhe-validade__card" aria-labelledby="dados-validade">
        <h2 id="dados-validade" className="detalhe-validade__secao-titulo">
          Validade e alerta
        </h2>

        <div className="detalhe-validade__grade">
          <div className="detalhe-validade__campo">
            <span className="detalhe-validade__rotulo">
              <CalendarDays size={15} aria-hidden="true" />
              Data de validade
            </span>
            <span className="detalhe-validade__valor">
              {registro.data.data_original || formatarData(registro.data.data_iso)}
            </span>
          </div>

          <div className="detalhe-validade__campo">
            <span className="detalhe-validade__rotulo">Vence hoje</span>
            <span className="detalhe-validade__valor">
              {registro.venceHoje ? 'Sim' : 'Não'}
            </span>
          </div>

          <div className="detalhe-validade__campo">
            <span className="detalhe-validade__rotulo">Antecedência do alerta</span>
            <span className="detalhe-validade__valor">
              {registro.alerta.dias_antecedencia} dias
            </span>
          </div>

          <div className="detalhe-validade__campo">
            <span className="detalhe-validade__rotulo">Início do período de alerta</span>
            <span className="detalhe-validade__valor">
              {formatarData(registro.data_inicio_alerta)}
            </span>
          </div>

          <div className="detalhe-validade__campo detalhe-validade__campo--amplo">
            <span className="detalhe-validade__rotulo">
              <Clock3 size={15} aria-hidden="true" />
              Último envio de alerta
            </span>
            <span className="detalhe-validade__valor">
              {formatarDataHora(registro.alerta.ultimo_envio_em)}
            </span>
          </div>

          {'dias_restantes' in registro && typeof registro.dias_restantes === 'number' && (
            <div className="detalhe-validade__campo">
              <span className="detalhe-validade__rotulo">Dias restantes</span>
              <span className="detalhe-validade__valor">
                {registro.dias_restantes}
              </span>
            </div>
          )}

          <div className="detalhe-validade__campo detalhe-validade__campo--amplo">
            <span className="detalhe-validade__rotulo">Dentro do período de alerta</span>
            <span className="detalhe-validade__valor">
              {registro.dentro_do_periodo_alerta ? 'Sim' : 'Não'}
            </span>
          </div>
        </div>
      </section>

      <section className="detalhe-validade__card" aria-labelledby="dados-registro">
        <h2 id="dados-registro" className="detalhe-validade__secao-titulo">
          Informações do registro
        </h2>

        <div className="detalhe-validade__grade">
          <div className="detalhe-validade__campo detalhe-validade__campo--amplo">
            <span className="detalhe-validade__rotulo">ID do registro</span>
            <span className="detalhe-validade__valor detalhe-validade__valor--id">
              {registro._id}
            </span>
          </div>

          <div className="detalhe-validade__campo">
            <span className="detalhe-validade__rotulo">Criado em</span>
            <span className="detalhe-validade__valor">
              {formatarDataHora(registro.criadoEm)}
            </span>
          </div>

          <div className="detalhe-validade__campo">
            <span className="detalhe-validade__rotulo">Atualizado em</span>
            <span className="detalhe-validade__valor">
              {formatarDataHora(registro.atualizadoEm)}
            </span>
          </div>
        </div>
      </section>
    </main>
  );
};

export default DetalheValidade;
