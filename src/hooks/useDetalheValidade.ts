import { useCallback, useEffect, useState } from "react";
import type { RegistroValidade } from "../types/registroValidade.types";
import { buscarValidadePorId } from "../services/validade.service";
import { extrairErroDoBackend } from "../utils/validade/apiErros";


type RetornoUseDetalheValidade = {
    registro: RegistroValidade | null;
    carregando: boolean;
    erro: string | null;
    recarregar: () => void; // útil para o modal na próxima fase
};

export const useDetalheValidade = (registroId: string | undefined): RetornoUseDetalheValidade => {
    const [registro, setRegistro] = useState<RegistroValidade | null>(null);
    const [carregando, setCarregando] = useState(true);
    const [erro, setErro] = useState<string | null>(null);
    const [versao, setVersao] = useState(0);

    const recarregar = useCallback(() => {
        setVersao((atual) => atual + 1)
    }, []);

    useEffect(() => {
        let ativo = true;

        if (!registroId) {
            setErro('Identificador do registro não informado');
            setCarregando(false);
            return;
        }

        const buscar = async () => {
            setCarregando(true);
            setErro(null);

            try {
                const dados = await buscarValidadePorId(registroId);

                if (ativo) {
                    setRegistro(dados);
                }
            } catch (error) {
                console.error('Erro ao carregar os detalhes do registro:', error);
                if (ativo) {
                    const { mensagem } = extrairErroDoBackend(error);
                    setErro(mensagem);
                }                
            } finally {
                if (ativo) {
                    setCarregando(false);
                }
            }
        };

        buscar();

        return () => {
            ativo = false;
        };
    }, [registroId, versao])


    return {
        registro,
        carregando,
        erro,
        recarregar
    }
}