import { useCallback, useEffect, useState } from "react";
import { MAPEAMENTO_STATUS, type ResultadoState, type StatusFiltro, type useBuscarValidadesReturn } from "../types/monitoramento.types";
import type { ApiResponse, RegistroValidade } from "../types/validade.types"
import api from "../services/api";

export const useBuscarValidades = (): useBuscarValidadesReturn => {
    const [registros, setRegistros] = useState<RegistroValidade[]>([]);
    const [statusFiltro, setStatusFiltro] = useState<StatusFiltro>('alerta');
    const [carregando, setCarregando] = useState<boolean>(true);
    const [erro, setErro] = useState<string | null>(null);
    const [encerrandoId, setEncerrandoId] = useState<string | null>(null); 
    const [resultado, setResultado] = useState<ResultadoState | null>(null);
    const [deletandoId, setDeletandoId] = useState<string | null>(null);


    //1. Transformando o buscarValidades em useCallback
    const buscarValidades = useCallback(async () =>{
        try {
        setCarregando(true);
        setErro(null);

        const statusApi = MAPEAMENTO_STATUS[statusFiltro];
        const resposta = await api.get<ApiResponse>(`/com-status?status=${statusApi}`);

        const dados = resposta.data?.dados || [];
        setRegistros(dados);

        console.log(`Status filtrado: ${statusFiltro} (enviado: ${statusApi})`);
        console.log('Registros retornados:', dados);
      } catch (erroApi) {
        console.error('Erro ao buscar validades:', erroApi);
        setErro('Não foi possível carregar os registros de validade.');
      } finally {
        setCarregando(false);
      }
    
    }, [statusFiltro])

    //2. O useEffect agora só chama buscarValidades
    useEffect(()=>{
        buscarValidades();
    },[statusFiltro])

    //3. Encerrando um registro
    const fecharResultado = useCallback(()=>{
        setResultado(null);
    },[]);

    const encerrarRegistro = useCallback(async(id:string)=>{
        const confirmar = window.confirm('Deseja realmente encerrar este registro de validade?')
        if (!confirmar) return;

        try {
            setEncerrandoId(id);
            setErro(null);
            await api.patch(`/${id}/encerrar`);
            await buscarValidades();

            //SUCESSO ao encerrar
            setResultado({
                mensagem:'Registro encerrado com sucesso',
                tipo:'sucesso'
            })
        } catch (error) {
            console.error('Erro ao encerrar registro de validade', error);
            //FRACASSO ao encerrar

            setResultado({
                mensagem:'Erro ao encerrar registro',
                tipo:'erro'
            })
        }finally{
            setEncerrandoId(null);
        }

    },[buscarValidades]);

    //4. Deletando Registro
    const deletarRegistro = useCallback(async(id:string)=>{
        const confirmar = window.confirm('Deseja realmente excluir este registro de validade?');
        if(!confirmar) return;
        try {
            setDeletandoId(id);
            setErro(null);
            await api.delete(`/deletarValidade/${id}`);
            await buscarValidades();

            setResultado({
                mensagem:'Registro excluido com sucesso',
                tipo:'sucesso'
            })
        } catch (error) {
            console.error('Erro ao excluir registro de validade');
            setResultado({
                mensagem:'Erro ao excluir registro',
                tipo:'erro'
            })
        }finally{
            setDeletandoId(null);
        }
    },[buscarValidades]);

    return {
        registros,
        statusFiltro,
        setStatusFiltro,
        carregando,
        erro,
        recarregar: buscarValidades,
        encerrarRegistro,
        encerrandoId,
        resultado,
        fecharResultado,
        deletarRegistro,
        deletandoId
    }
}