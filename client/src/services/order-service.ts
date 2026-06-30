import type { IOrderRequest, IResponse } from "@/commons/types";
import { api } from "@/lib/axios";

const orderURL = "/pedidos";

const create = async (order: IOrderRequest): Promise<IResponse> => {
  try {
    const response = await api.post(orderURL, order);

    return {
      status: response.status,
      success: true,
      message: "Pedido criado com sucesso",
      data: response.data,
    };
  } catch (err: any) {
    return {
      status: err.response?.status || 400,
      success: false,
      message:
        err.response?.data?.message ||
        err.response?.data?.error ||
        "Falha ao finalizar pedido",
      data: err.response?.data,
    };
  }
};

const findAll = async (): Promise<IResponse> => {
  try {
    const response = await api.get(orderURL);

    return {
      status: response.status,
      success: true,
      message: "Pedidos carregados com sucesso",
      data: response.data,
    };
  } catch (err: any) {
    return {
      status: err.response?.status || 400,
      success: false,
      message: "Falha ao carregar pedidos",
      data: err.response?.data,
    };
  }
};

const OrderService = {
  create,
  findAll,
};

export default OrderService;