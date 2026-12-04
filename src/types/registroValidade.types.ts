export type StatusValidade = 'espera' | 'alerta' | 'vencido' | 'encerrado'

export interface RegistroValidade {
  _id: string
  data: {
    ano: number
    mes: number
    dia: number
    data_iso: string
    data_original: string
  }
  produto: {
    _id_produto: string
    codigoBarras: string
    nome: string
  }
  alerta: {
    dias_antecedencia: number
    ultimo_envio_em: string
  }
  validade: StatusValidade
  criadoEm: string
  atualizadoEm: string
  dentro_do_periodo_alerta: boolean
  data_inicio_alerta: string
  venceHoje: boolean
  dias_restantes: number | null;
}

export interface RespostaValidade{
    sucesso:boolean;
    dados: RegistroValidade[];
}

export interface RespostaApi<T> {
  sucesso: boolean;
  dados: T;
}

export type RespostaValidadeLista = RespostaApi<RegistroValidade[]>;
export type RespostaValidadeIndividual = RespostaApi<RegistroValidade>;

// Campo do formulário que deve exibir o erro
export type CampoComErro = 'data' | 'alerta' | 'geral';

