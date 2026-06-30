export interface IUserRegister {
  displayName: string;
  username: string;
  password: string;
}

export interface IUserLogin {
  username: string;
  password: string;
}

export interface IResponse {
  status?: number;
  success?: boolean;
  message?: string;
  data?: object;
}

export interface ICategory {
  id?: number;
  nome: string;
}

export interface IProduct {
  id?: number;
  nome: string;
  descricao: string;
  preco: number;
  urlImagem?: string;
  categoria?: ICategory;
}

export interface Authorities {
  authority: string;
}

export interface AuthenticatedUser {
  username: string;
  displayName?: string;
  authorities?: Authorities[];
}

export interface AuthenticationResponse {
  token: string;
  user?: AuthenticatedUser;
}

export interface ICartItem {
  product: IProduct;
  quantidade: number;
}

export interface IAddress {
  id?: number;
  logradouro: string;
  numero: string;
  complemento: string;
  bairro: string;
  cidade: string;
  estado: string;
  cep: string;
}

export interface IOrderItemRequest {
  produtoId: number;
  quantidade: number;
}

export interface IOrderRequest {
  enderecoId: number;
  itens: IOrderItemRequest[];
}

export interface IOrder {
  id: number;
  dataPedido: string;
  status: string;
  subtotal: number;
  frete: number;
  total: number;
  endereco: IAddress;
  itens: {
    id: number;
    quantidade: number;
    precoUnitario: number;
    subtotal: number;
    produto: IProduct;
  }[];
}