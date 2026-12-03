import type { RespostaValidadeIndividual } from "../types/registroValidade.types";
import api from "./api";

export const buscarValidadePorId = async (id: string) => {
  const resposta = await api.get<RespostaValidadeIndividual>(`/validade/${id}`);
  return resposta.data.dados;
}

