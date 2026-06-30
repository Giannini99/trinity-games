import type { IProduct, IResponse } from "@/commons/types";
import { api } from "@/lib/axios";

const productURL = "/produtos";

const findAll = async (): Promise<IResponse> => {
  try {
    const response = await api.get(productURL);

    return {
      status: response.status,
      success: true,
      message: "Lista de produtos carregada com sucesso",
      data: response.data,
    };
  } catch (err: any) {
    return {
      status: err.response?.status || 400,
      success: false,
      message: "Falha ao carregar produtos",
      data: err.response?.data,
    };
  }
};

const findById = async (id: number): Promise<IResponse> => {
  try {
    const response = await api.get(`${productURL}/${id}`);

    return {
      status: response.status,
      success: true,
      message: "Produto carregado com sucesso",
      data: response.data,
    };
  } catch (err: any) {
    return {
      status: err.response?.status || 400,
      success: false,
      message: "Falha ao carregar produto",
      data: err.response?.data,
    };
  }
};

const save = async (product: IProduct): Promise<IResponse> => {
  try {
    const payload = {
      nome: product.nome,
      descricao: product.descricao,
      preco: product.preco,
      urlImagem: product.urlImagem,
      categoriaId: product.categoria?.id,
    };

    //console.log("Payload enviado para produto:", payload);

    const response = product.id
      ? await api.put(`${productURL}/${product.id}`, payload)
      : await api.post(productURL, payload);

    return {
      status: response.status,
      success: true,
      message: product.id
        ? "Produto atualizado com sucesso"
        : "Produto salvo com sucesso",
      data: response.data,
    };
  } catch (err: any) {
    //console.error("Erro completo ao salvar produto:", err);
    //console.error("Status:", err.response?.status);
    //console.error("Resposta do backend:", err.response?.data);

    return {
      status: err.response?.status || 400,
      success: false,
      message:
        err.response?.data?.message ||
        err.response?.data?.error ||
        "Falha ao salvar produto",
      data: err.response?.data,
    };
  }
};

const remove = async (id: number): Promise<IResponse> => {
  try {
    const response = await api.delete(`${productURL}/${id}`);

    return {
      status: response.status,
      success: true,
      message: "Produto removido com sucesso",
      data: response.data,
    };
  } catch (err: any) {
    return {
      status: err.response?.status || 400,
      success: false,
      message: "Falha ao remover produto",
      data: err.response?.data,
    };
  }
};

const ProductService = {
  findAll,
  findById,
  save,
  remove,
};

export default ProductService;