import type { ReactNode } from 'react';

type PropsCampoDetalhe = {
  rotulo: string;
  valor: ReactNode;
  icone?: ReactNode;
  amplo?: boolean;
  tipoValor?: 'id' | 'normal';
};

const CampoDetalhe = ({
  rotulo,
  valor,
  icone,
  amplo = false,
  tipoValor = 'normal',
}: PropsCampoDetalhe) => {
  const classeCampo = [
    'detalhe-validade__campo',
    amplo ? 'detalhe-validade__campo--amplo' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const classeValor = [
    'detalhe-validade__valor',
    tipoValor === 'id' ? 'detalhe-validade__valor--id' : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <div className={classeCampo}>
      <span className="detalhe-validade__rotulo">
        {icone}
        {rotulo}
      </span>
      <span className={classeValor}>{valor}</span>
    </div>
  );
};

export default CampoDetalhe;
