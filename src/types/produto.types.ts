// src/types/produto.types.ts
export interface Produto {
  _id: string;
  nome: string;
  codigoBarras: string;
  criadoEm: string;
  atualizadoEm: string;
}

export interface ProdutoBuscado {
  _id: string;
  codigoBarras: string;
  nome: string;
  criadoEm: string;
  atualizadoEm: string;
}

export interface BuscarProdutosResponse {
  sucesso: boolean;
  dados: ProdutoBuscado[];
}

export type StatusBusca = 'idle' | 'loading' | 'success' | 'error';

export interface UseBuscarProdutosReturn {
  termo: string;
  setTermo: (termo: string) => void;
  produtos: ProdutoBuscado[];
  status: StatusBusca;
  mensagem: string;
}