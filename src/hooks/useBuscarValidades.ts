import { useCallback, useEffect, useState } from "react";
import { MAPEAMENTO_STATUS, type StatusFiltro, type useBuscarValidadesReturn } from "../types/monitoramento.types";
import type { RegistroValidade, RespostaValidadeLista } from "../types/registroValidade.types";
import api from "../services/api";

export const useBuscarValidades = (): useBuscarValidadesReturn => {
  const [registros, setRegistros] = useState<RegistroValidade[]>([]);
  const [statusFiltro, setStatusFiltro] = useState<StatusFiltro>('alerta');
  const [carregando, setCarregando] = useState<boolean>(true);
  const [erro, setErro] = useState<string | null>(null);

  const buscarValidades = useCallback(async () => {
    try {
      setCarregando(true);
      setErro(null);
      const statusApi = MAPEAMENTO_STATUS[statusFiltro];
      const resposta = await api.get<RespostaValidadeLista>(`/com-status?status=${statusApi}`);
      setRegistros(resposta.data?.dados || []);
    } catch (erroApi) {
      console.error('Erro ao buscar validades:', erroApi);
      setErro('Não foi possível carregar os registros de validade.');
    } finally {
      setCarregando(false);
    }
  }, [statusFiltro]);

  useEffect(() => {
    buscarValidades();
  }, [buscarValidades]); // mais correto que [statusFiltro]

  return { registros, statusFiltro, setStatusFiltro, carregando, erro, recarregar: buscarValidades };
};
