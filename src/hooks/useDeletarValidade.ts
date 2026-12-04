import { useCallback, useState } from "react";
import { deletarValidade } from "../services/validade.service";
import { classificarErroOperacao, type ResultadoAcao } from "../utils/validade/apiErros";

export type RetornoUseDeletarValidade = {
  deletar: (id: string) => Promise<ResultadoAcao>;
  deletandoId: string | null;
};

export const useDeletarValidade = (): RetornoUseDeletarValidade => {
  const [deletandoId, setDeletandoId] = useState<string | null>(null);

  const deletar = useCallback(async (id: string): Promise<ResultadoAcao> => {
    setDeletandoId(id);

    try {
      await deletarValidade(id);
      return { sucesso: true };
    } catch (error) {
      console.error("Erro ao excluir registro de validade:", error);
      return { sucesso: false, erro: classificarErroOperacao(error) };
    } finally {
      setDeletandoId(null);
    }
  }, []);

  return { deletar, deletandoId };
};
