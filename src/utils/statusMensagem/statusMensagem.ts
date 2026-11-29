import type { StatusFiltro } from "../../types/monitoramento.types";

export const MENSAGEM_VAZIO: Record<StatusFiltro, { titulo: string; descricao: string }> = {
  espera: {
    titulo: 'Nenhum produto em espera',
    descricao: 'Nenhum registro aguardando análise no momento. Quando um novo produto estiver em período de espera ele aparecerá aqui.',
  },
  alerta: {
    titulo: 'Tudo sob controle!',
    descricao: 'Nenhum produto próximo do vencimento. Continue monitorando para não perder nenhum prazo.',
  },
  vencido: {
    titulo: 'Nenhum produto vencido',
    descricao: 'Ótima notícia! Nenhum produto vencido.',
  },
  encerrado: {
    titulo: 'Nenhum registro encerrado',
    descricao: 'Ainda não há registros encerrados.',
  },
};