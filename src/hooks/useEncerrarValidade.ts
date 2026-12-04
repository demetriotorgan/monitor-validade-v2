import { useCallback, useState } from "react";
import { encerrarValidade } from "../services/validade.service";
import { classificarErroOperacao, type ResultadoAcao } from "../utils/validade/apiErros";

export type RetornoUseEncerrarValidade = {
  encerrar: (id: string) => Promise<ResultadoAcao>;
  encerrandoId: string | null;
  encerrandoValidade: boolean;
};

export const useEncerrarValidade = (): RetornoUseEncerrarValidade => {
  const [encerrandoId, setEncerrandoId] = useState<string | null>(null);
  const [encerrandoValidade, setEncerrandoValidade] = useState<boolean>(false);

  const encerrar = useCallback(async (id: string): Promise<ResultadoAcao> => {
    setEncerrandoId(id);

    try {
      setEncerrandoValidade(true);
      await encerrarValidade(id);
      return { sucesso: true };
    } catch (error) {
      console.error("Erro ao encerrar registro de validade:", error);
      return { sucesso: false, erro: classificarErroOperacao(error) };
    } finally {
      setEncerrandoId(null);
      setEncerrandoValidade(false);
    }
  }, []);

  return { encerrar, encerrandoId, encerrandoValidade };
};
