import { Link } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Spinner from '../../../../Spinner/Spinner'; 

type PropsEstadosDetalhe = {
  carregando: boolean;
  erro?: string | null;
};

const EstadosDetalhe = ({ carregando, erro }: PropsEstadosDetalhe) => {
  if (carregando) {
    return <Spinner loading />;
  }

  const temErro = Boolean(erro);
  const mensagem = erro ?? 'Registro não encontrado.';

  return (
    <main className="detalhe-validade">
      <Link className="detalhe-validade__voltar" to="/monitoramento">
        <ArrowLeft size={18} aria-hidden="true" />
        Voltar ao monitoramento
      </Link>

      <p
        className={`detalhe-validade__mensagem${temErro ? ' detalhe-validade__mensagem--erro' : ''}`}
        role={temErro ? 'alert' : undefined}
      >
        {mensagem}
      </p>
    </main>
  );
};

export default EstadosDetalhe;
