import type { RegistroValidade } from "./registroValidade.types";

export type AtualizarValidadeDTO = {
  data: {
    data_iso: string; // "YYYY-MM-DD" — formato ISO estrito "AAAA-MM-DD"
  };
  alerta: {
    dias_antecedencia: number; // inteiro > 0
  };
};

export type CorrigirValidadeResponse = {
  sucesso: boolean;
  mensagem: string;              // "Registro corrigido com sucesso." → feedback
  dados: RegistroValidade;       // já recalculado com o novo status
};


export type CampoComErro = 'data' | 'alerta' | 'geral';

export type ErroEdicaoAPI = {
  statusCode: number;   // vem do HTTP (error.response.status)
  codigo: string;       // vem do JSON do backend
  mensagem: string;     // vem do JSON do backend
  campo: CampoComErro;  // ← novo: onde renderizar no formulário
  terminal: boolean;    // ← novo: travar o form (JA_ENCERRADO / JA_VENCIDO)
};

export type RespostaValidadeIndividual = {
  sucesso: boolean;
  mensagem?: string;             // GET: pode não trazer
  dados: RegistroValidade;       // IValidadeComStatus
};

