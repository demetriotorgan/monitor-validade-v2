import { useCallback, useState } from "react"
import { type RespostaValidade, type RegistroValidade } from "../types/registroValidade.types"
import api from "../services/api";

interface useBuscarProdutosEmAlertaReturn{
    produtosEmAlerta: RegistroValidade[];
    carregandoAlerta:boolean;
    buscarAlertas: ()=>Promise<void>;
}

export const useBuscarProdutosEmAlerta = (): useBuscarProdutosEmAlertaReturn=>{
    const [produtosEmAlerta, setProdutosEmAlerta] = useState<RegistroValidade[]>([]);
    const [carregandoAlerta, setCarregandoAlertas] = useState<boolean>(false);

    //1. buscadnoAlertas useCallback
    const buscarAlertas = useCallback(async()=>{
        try {
            setCarregandoAlertas(true);
            const resposta = await api.get<RespostaValidade>('/com-status?apenas_alerta=true');
            const dados = (resposta.data?.dados ?? []).filter((registro)=> !registro.venceHoje)
            setProdutosEmAlerta(dados);
        } catch (error) {
            console.error('Erro ao listar produtos em alerta')
        }finally{
            setCarregandoAlertas(false);
        }
    },[]);
    
return{
    produtosEmAlerta,
    carregandoAlerta,
    buscarAlertas
}
}