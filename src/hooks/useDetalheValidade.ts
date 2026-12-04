import { useCallback, useEffect, useState } from "react";
import type { RegistroValidade } from "../types/registroValidade.types";
import { buscarValidadePorId } from "../services/validade.service";
import { extrairErroDoBackend } from "../utils/validade/apiErros";


type RetornoUseDetalheValidade = {
    registro: RegistroValidade | null;
    carregando: boolean;
    erro: string | null;
    recarregar: () => Promise<void>;
};

export const useDetalheValidade = (registroId: string | undefined): RetornoUseDetalheValidade => {
    const [registro, setRegistro] = useState<RegistroValidade | null>(null);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState<string | null>(null);    

    const recarregar = useCallback(async () => {
    if (!registroId) {
        setErro('Identificador do registro não informado');
        setCarregando(false);
        return;
    }

    setCarregando(true);
    setErro(null);

    try {
        const dados = await buscarValidadePorId(registroId);
        setRegistro(dados);
    } catch (error) {
        const { mensagem } = extrairErroDoBackend(error);
        setErro(mensagem);
    } finally {
        setCarregando(false);
    }
}, [registroId]);

useEffect(() => {
    void recarregar();
}, [recarregar]);

    return {
        registro,
        carregando,
        erro,
        recarregar
    }
}