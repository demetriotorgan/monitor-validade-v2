import type { ReactNode } from 'react';

type PropsCardDetalhe = {
  id: string;
  titulo: string;
  children: ReactNode;
};

const CardDetalhe = ({ id, titulo, children }: PropsCardDetalhe) => (
  <section className="detalhe-validade__card" aria-labelledby={id}>
    <h2 id={id} className="detalhe-validade__secao-titulo">
      {titulo}
    </h2>

    <div className="detalhe-validade__grade">{children}</div>
  </section>
);

export default CardDetalhe;
