import { isAxiosError } from 'axios';

const MENSAGEM_PADRAO = 'Não foi possível completar a operação.';

export type ErroBrutoAPI = {
  statusCode: number;
  codigo: string;
  mensagem: string;
};

export type ErroOperacao = {
  statusCode: number;
  codigo: string;
  mensagem: string;
  terminal: boolean; // true para JA_ENCERRADO / JA_VENCIDO
};

export type ResultadoAcao =
  | { sucesso: true }
  | { sucesso: false; erro: ErroOperacao };

export function extrairErroDoBackend(error: unknown): ErroBrutoAPI {
  if (isAxiosError(error)) {
    const corpo = error.response?.data as {
      sucesso?: boolean;
      erro?: string;
      codigo?: string;
    } | undefined;

    if (typeof corpo?.erro === 'string' && corpo.erro.trim().length > 0) {
      return {
        statusCode: error.response?.status ?? 0,
        codigo: corpo.codigo ?? 'ERRO_DESCONHECIDO',
        mensagem: corpo.erro,
      };
    }
  }

  return {
    statusCode: 0,
    codigo: 'ERRO_DESCONHECIDO',
    mensagem: MENSAGEM_PADRAO,
  };
}

export class ErroRequisicao extends Error {
  readonly codigo: string;
  readonly statusCode: number;

  constructor(mensagem: string, codigo: string, statusCode: number) {
    super(mensagem);
    this.name = 'ErroRequisicao';
    this.codigo = codigo;
    this.statusCode = statusCode;
  }
}

// utils/validade/apiErros.ts
export const CODIGOS_TERMINAIS = new Set(['JA_ENCERRADO', 'JA_VENCIDO']);

export function classificarErroOperacao(error: unknown): ErroOperacao {
  if (error instanceof ErroRequisicao) {
    return {
      statusCode: error.statusCode,
      codigo: error.codigo,
      mensagem: error.message,
      terminal: CODIGOS_TERMINAIS.has(error.codigo),
    };
  }
  return {
    statusCode: 0,
    codigo: 'ERRO_DESCONHECIDO',
    mensagem: 'Não foi possível concluir a operação.',
    terminal: false,
  };
}
