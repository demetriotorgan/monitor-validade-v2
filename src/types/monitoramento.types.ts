import type { TipoResultado } from "../components/layout/Mensagem/Resultado";
import type { RegistroValidade } from "./validade.types";

export type StatusFiltro = RegistroValidade['validade'];

export const MAPEAMENTO_STATUS: Record<StatusFiltro, string> = {
  espera: 'espera',
  alerta: 'alerta',
  vencido: 'vencido',
  encerrado: 'encerrado',
};

export const LABEL_STATUS: Record<StatusFiltro, string> = {
  espera: 'ESPERA',
  alerta: 'ALERTA',
  vencido: 'VENCIDO',
  encerrado: 'ENCERRADO',
};

export const COR_STATUS: Record<StatusFiltro, string> = {
  espera: '#3b82f6',
  alerta: '#f59e0b',
  vencido: '#ef4444',
  encerrado: '#10b981',
};

export interface ResultadoState {
  mensagem: string;
  tipo: TipoResultado;
}

export interface useBuscarValidadesReturn {
    registros: RegistroValidade[];
    statusFiltro: StatusFiltro;
    setStatusFiltro: (status: StatusFiltro) => void;
    carregando: boolean;
    erro: string | null;
    recarregar: () => Promise<void>
    encerrarRegistro: (id: string) => Promise<void>;
    encerrandoId: string | null;
    resultado: ResultadoState | null;
    fecharResultado: ()=>void;
    deletarRegistro:(id:string) => Promise<void>;
    deletandoId: string | null;
}