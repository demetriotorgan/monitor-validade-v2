import { useCallback, useState } from "react";
import { encerrarValidade } from "../services/validade.service";
import { classificarErroOperacao, type ResultadoAcao } from "../utils/validade/apiErros";

export type RetornoUseEncerrarValidade = {
  encerrar: (id: string) => Promise<ResultadoAcao>;
  encerrandoId: string | null;
};

export const useEncerrarValidade = (): RetornoUseEncerrarValidade => {
  const [encerrandoId, setEncerrandoId] = useState<string | null>(null);

  const encerrar = useCallback(async (id: string): Promise<ResultadoAcao> => {
    setEncerrandoId(id);

    try {
      await encerrarValidade(id);
      return { sucesso: true };
    } catch (error) {
      console.error("Erro ao encerrar registro de validade:", error);
      return { sucesso: false, erro: classificarErroOperacao(error) };
    } finally {
      setEncerrandoId(null);
    }
  }, []);

  return { encerrar, encerrandoId };
};
