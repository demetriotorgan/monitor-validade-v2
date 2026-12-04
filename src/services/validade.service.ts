import type { AtualizarValidadeDTO, CorrigirValidadeResponse } from "../types/editar.validade.types";
import type { RegistroValidade, RespostaValidadeIndividual } from "../types/registroValidade.types";
import { ErroRequisicao } from "../utils/validade/apiErros";
import { extrairErroDoBackend } from "../utils/validade/apiErros"; 
import api from "./api";

export const buscarValidadePorId = async (id: string) => {
  const resposta = await api.get<RespostaValidadeIndividual>(`/validade/${id}`);
  return resposta.data.dados;
}

/**
 * Corrige uma validade (PATCH /validade/:id).
 * Retorna o documento já recalculado pelo backend.
 * Lança ErroRequisicao com { codigo, mensagem } em caso de falha.
 */
export const corrigirValidade = async (
  id: string,
  dto: AtualizarValidadeDTO
): Promise<RegistroValidade> => {
  try {
    const resposta = await api.patch<CorrigirValidadeResponse>(`/${id}/corrigir`,dto);
    return resposta.data.dados;
  } catch (error) {
    const { codigo, mensagem,statusCode } = extrairErroDoBackend(error);
    throw new ErroRequisicao(mensagem, codigo, statusCode);
  }
};

// Tipo da resposta do PATCH /:id/encerrar (contrato do controller)
export type EncerrarValidadeResponse = {
  sucesso: boolean;
  mensagem: string;
  dados: RegistroValidade; // já com validade: 'encerrado'
};

export const encerrarValidade = async (id: string): Promise<RegistroValidade> => {
  try {
    const resposta = await api.patch<EncerrarValidadeResponse>(`/${id}/encerrar`);
    return resposta.data.dados;
  } catch (error) {
    const { codigo, mensagem, statusCode } = extrairErroDoBackend(error);
    throw new ErroRequisicao(mensagem, codigo, statusCode);
  }
};

// Documentação do contrato real (não usado como retorno do serviço):
// { sucesso: true, mensagem: 'Validade deletada com sucesso', dados: <documento bruto .lean()> }

export const deletarValidade = async (id: string): Promise<void> => {
  try {
    await api.delete(`/deletarValidade/${id}`);
  } catch (error) {
    const { codigo, mensagem, statusCode } = extrairErroDoBackend(error);
    throw new ErroRequisicao(mensagem, codigo, statusCode);
  }
};