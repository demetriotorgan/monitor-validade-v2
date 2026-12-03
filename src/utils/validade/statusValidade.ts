import type { RegistroValidade } from "../../types/registroValidade.types";

export const statusTexto: Record<RegistroValidade['validade'], string> = {
  espera: 'Aguardando período de alerta',
  alerta: 'Em período de alerta',
  vencido: 'Vencido',
  encerrado: 'Encerrado',
};

export const obterTextoStatus = (registro: RegistroValidade): string =>
  registro.venceHoje ? 'Vence Hoje' : statusTexto[registro.validade];
