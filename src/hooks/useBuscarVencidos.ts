import { useCallback, useState } from "react"
import { type RegistroValidade, type RespostaValidade } from "../types/registroValidade.types"
import api from "../services/api";

interface useBuscarVencidosReturn{
validadesVencidas: RegistroValidade[];
buscandoVencidos:boolean;
buscarVencidos: ()=>Promise<void>
}

export const useBuscarVencidos = (): useBuscarVencidosReturn=>{
    const [validadesVencidas, setValidadesVencidas] = useState<RegistroValidade[]>([]);
    const [buscandoVencidos, setBuscandoVencidos] = useState<boolean>(false);

    //1.buscarVencidos useCallback
    const buscarVencidos = useCallback(async ()=>{
        try {
            setBuscandoVencidos(true);
            const resposta = await api.get<RespostaValidade>('/com-status?status=VENCIDA')
            const dados = resposta.data?.dados || [];
            setValidadesVencidas(dados);
        } catch (error) {
            console.error('Erro ao listar produtos vencidos');            
        }finally{
            setBuscandoVencidos(false);
        }
    },[])

    return{
        validadesVencidas,
        buscandoVencidos,
        buscarVencidos
    }
}