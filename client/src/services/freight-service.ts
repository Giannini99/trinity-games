import type { IResponse } from "@/commons/types";
import { api } from "@/lib/axios";

const freightURL = "/fretes";

const calculate = async (cep: string): Promise<IResponse> => {
  try {
    const cepLimpo = cep.replace(/\D/g, "");

    const response = await api.get(`${freightURL}/calcular`, {
      params: {
        cep: cepLimpo,
      },
    });

    return {
      status: response.status,
      success: true,
      message: "Frete calculado com sucesso",
      data: response.data,
    };
  } catch (err: any) {
    return {
      status: err.response?.status || 400,
      success: false,
      message: "Falha ao calcular frete",
      data: err.response?.data,
    };
  }
};

const FreightService = {
  calculate,
};

export default FreightService;