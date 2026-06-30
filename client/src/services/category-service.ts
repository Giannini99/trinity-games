import type { ICategory, IResponse } from "@/commons/types";
import { api } from "@/lib/axios";

const categoryURL = "/categorias";

const findAll = async (): Promise<IResponse> => {
  try {
    const response = await api.get(categoryURL);

    return {
      status: response.status,
      success: true,
      message: "Categorias carregadas com sucesso",
      data: response.data,
    };
  } catch (err: any) {
    return {
      status: err.response?.status || 400,
      success: false,
      message: "Falha ao carregar categorias",
      data: err.response?.data,
    };
  }
};

const findById = async (id: number): Promise<IResponse> => {
  try {
    const response = await api.get(`${categoryURL}/${id}`);

    return {
      status: response.status,
      success: true,
      message: "Categoria carregada com sucesso",
      data: response.data,
    };
  } catch (err: any) {
    return {
      status: err.response?.status || 400,
      success: false,
      message: "Falha ao carregar categoria",
      data: err.response?.data,
    };
  }
};

const save = async (category: ICategory): Promise<IResponse> => {
  try {
    const response = category.id
      ? await api.put(`${categoryURL}/${category.id}`, category)
      : await api.post(categoryURL, category);

    return {
      status: response.status,
      success: true,
      message: category.id
        ? "Categoria atualizada com sucesso"
        : "Categoria salva com sucesso",
      data: response.data,
    };
  } catch (err: any) {
    return {
      status: err.response?.status || 400,
      success: false,
      message:
        err.response?.data?.message ||
        err.response?.data?.error ||
        "Falha ao salvar categoria",
      data: err.response?.data,
    };
  }
};

const remove = async (id: number): Promise<IResponse> => {
  try {
    const response = await api.delete(`${categoryURL}/${id}`);

    return {
      status: response.status,
      success: true,
      message: "Categoria removida com sucesso",
      data: response.data,
    };
  } catch (err: any) {
    return {
      status: err.response?.status || 400,
      success: false,
      message:
        err.response?.data?.message ||
        err.response?.data?.error ||
        "Falha ao remover categoria",
      data: err.response?.data,
    };
  }
};

const CategoryService = {
  findAll,
  findById,
  save,
  remove,
};

export default CategoryService;