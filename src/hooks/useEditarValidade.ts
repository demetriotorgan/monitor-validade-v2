import { useCallback, useState } from "react";
import type { CampoComErro, RegistroValidade } from "../types/registroValidade.types";
import type { AtualizarValidadeDTO, ErroEdicaoAPI } from "../types/editar.validade.types";
import { corrigirValidade } from "../services/validade.service";
import { ErroRequisicao } from "../utils/validade/apiErros";

type RetornoUseEditarValidade = {
  salvar: (
    id: string,
    dto: AtualizarValidadeDTO
  ) => Promise<RegistroValidade | null>;
  salvando: boolean;
  erro: ErroEdicaoAPI | null; // ← antes era ErroEdicao
  limparErro: () => void;
};


const CODIGO_POR_CAMPO: Record<string, CampoComErro> = {
  ERRO_DE_DIAS: 'alerta',
  DATA_PASSADA: 'data',
  DATA_IGUAL_HOJE: 'data',
  FICARIA_VENCIDO: 'data',
};

const CODIGOS_TERMINAIS = new Set(['JA_ENCERRADO', 'JA_VENCIDO']);

function classificarErro(rejeitado: ErroRequisicao): ErroEdicaoAPI {
  return {
    statusCode: rejeitado.statusCode,
    codigo: rejeitado.codigo,
    mensagem: rejeitado.message, // ← ErroRequisicao usa .message (herdado de Error)
    campo: CODIGO_POR_CAMPO[rejeitado.codigo] ?? 'geral',
    terminal: CODIGOS_TERMINAIS.has(rejeitado.codigo),
  };
}

export const useEditarValidade = (): RetornoUseEditarValidade => {
  const [salvando, setSalvando] = useState(false);
  const [erro, setErro] = useState<ErroEdicaoAPI | null>(null);

  const limparErro = useCallback(() => setErro(null), []);

  const salvar = useCallback(
    async (id: string, dto: AtualizarValidadeDTO): Promise<RegistroValidade | null> => {
      setSalvando(true);
      setErro(null);

      try {
        const dados = await corrigirValidade(id, dto);
        return dados; // sucesso: null só em falha
      } catch (error) {
        if (error instanceof ErroRequisicao) {
          setErro(classificarErro(error));
        } else {
          setErro({
            statusCode: 0,
            codigo: 'ERRO_DESCONHECIDO',
            mensagem: 'Não foi possível corrigir o registro.',
            campo: 'geral',
            terminal: false,
          });
        }
        return null;
      } finally {
        setSalvando(false);
      }
    },
    []
  );

  return { salvar, salvando, erro, limparErro };
};