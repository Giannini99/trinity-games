import type { IAddress, IResponse } from "@/commons/types";
import { api } from "@/lib/axios";

const addressURL = "/enderecos";

const findAll = async (): Promise<IResponse> => {
  try {
    const response = await api.get(addressURL);

    return {
      status: response.status,
      success: true,
      message: "Endereços carregados com sucesso",
      data: response.data,
    };
  } catch (err: any) {
    return {
      status: err.response?.status || 400,
      success: false,
      message: "Falha ao carregar endereços",
      data: err.response?.data,
    };
  }
};

const save = async (address: IAddress): Promise<IResponse> => {
  try {
    const response = await api.post(addressURL, address);

    return {
      status: response.status,
      success: true,
      message: "Endereço salvo com sucesso",
      data: response.data,
    };
  } catch (err: any) {
    return {
      status: err.response?.status || 400,
      success: false,
      message:
        err.response?.data?.message ||
        err.response?.data?.error ||
        "Falha ao salvar endereço",
      data: err.response?.data,
    };
  }
};

const AddressService = {
  findAll,
  save,
};

export default AddressService;