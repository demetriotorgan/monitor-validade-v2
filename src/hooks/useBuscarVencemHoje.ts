import { useCallback, useState } from "react"
import type { RegistroValidade, RespostaValidade } from "../types/registroValidade.types";
import api from "../services/api";

interface useBuscarVencemHojeReturn{
    produtosVenceHoje: RegistroValidade[];
    carregandoVencemHoje: boolean;
    buscarVencemHoje: ()=>Promise<void>
}

export const useBuscarVencemHoje = (): useBuscarVencemHojeReturn => {
    const [produtosVenceHoje, setProdutosVenceHoje] = useState<RegistroValidade[]>([]);
    const [carregandoVencemHoje, setCarregandoVencemHoje] = useState<boolean>(false);

    //1. buscarVencemHoje useCallback
    const buscarVencemHoje = useCallback(async () => {
        try {
            setCarregandoVencemHoje(true);
            const resposta = await api.get<RespostaValidade>('/vencem-hoje');
            const dados = resposta.data?.dados || [];
            setProdutosVenceHoje(dados);
        } catch (error) {
            console.error('Erro ao listar produtos que vencem hoje');
        }finally{
            setCarregandoVencemHoje(false);
        }
    }, []);

    return {
        produtosVenceHoje,
        carregandoVencemHoje,
        buscarVencemHoje
    }
}