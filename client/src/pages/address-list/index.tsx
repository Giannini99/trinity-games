import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import { Button } from "primereact/button";
import { Card } from "primereact/card";
import { InputText } from "primereact/inputtext";
import { Toast } from "primereact/toast";

import type { IAddress } from "@/commons/types";
import AddressService from "@/services/address-service";

type AddressFormData = Omit<IAddress, "id">;

interface ViaCepResponse {
  cep: string;
  logradouro: string;
  complemento: string;
  bairro: string;
  localidade: string;
  uf: string;
  erro?: boolean;
}

const emptyAddress: AddressFormData = {
  logradouro: "",
  numero: "",
  complemento: "",
  bairro: "",
  cidade: "",
  estado: "",
  cep: "",
};

export const AddressListPage = () => {
  const [addresses, setAddresses] = useState<IAddress[]>([]);
  const [address, setAddress] = useState<AddressFormData>(emptyAddress);
  const [saving, setSaving] = useState(false);
  const [searchingCep, setSearchingCep] = useState(false);

  const toast = useRef<Toast>(null);
  const navigate = useNavigate();

  useEffect(() => {
    loadAddresses();
  }, []);

  const loadAddresses = async () => {
    const response = await AddressService.findAll();

    if (response.status === 200 && Array.isArray(response.data)) {
      setAddresses(response.data as IAddress[]);
    }
  };

  const formatCep = (value: string) => {
    const onlyNumbers = value.replace(/\D/g, "").slice(0, 8);

    if (onlyNumbers.length <= 5) {
      return onlyNumbers;
    }

    return `${onlyNumbers.slice(0, 5)}-${onlyNumbers.slice(5)}`;
  };

  const handleChange = (field: keyof AddressFormData, value: string) => {
    let formattedValue = value;

    if (field === "cep") {
      formattedValue = formatCep(value);
    }

    if (field === "estado") {
      formattedValue = value.toUpperCase().slice(0, 2);
    }

    setAddress((prev) => ({
      ...prev,
      [field]: formattedValue,
    }));
  };

  const handleSearchCep = async () => {
    const cepLimpo = address.cep.replace(/\D/g, "");

    if (cepLimpo.length !== 8) {
      toast.current?.show({
        severity: "warn",
        summary: "CEP inválido",
        detail: "Informe um CEP com 8 dígitos.",
        life: 3000,
      });

      return;
    }

    setSearchingCep(true);

    try {
      const response = await fetch(`https://viacep.com.br/ws/${cepLimpo}/json/`);
      const data = (await response.json()) as ViaCepResponse;

      if (data.erro) {
        toast.current?.show({
          severity: "warn",
          summary: "CEP não encontrado",
          detail: "Não foi possível encontrar um endereço para este CEP.",
          life: 3000,
        });

        return;
      }

      setAddress((prev) => ({
        ...prev,
        cep: formatCep(data.cep || cepLimpo),
        logradouro: data.logradouro || prev.logradouro,
        bairro: data.bairro || prev.bairro,
        cidade: data.localidade || prev.cidade,
        estado: data.uf || prev.estado,
        complemento: prev.complemento || data.complemento || "",
      }));

      toast.current?.show({
        severity: "success",
        summary: "CEP encontrado",
        detail: "Endereço preenchido automaticamente.",
        life: 3000,
      });
    } catch {
      toast.current?.show({
        severity: "error",
        summary: "Erro",
        detail: "Não foi possível consultar o CEP no momento.",
        life: 3000,
      });
    } finally {
      setSearchingCep(false);
    }
  };

  const isFormInvalid = () => {
    const cepLimpo = address.cep.replace(/\D/g, "");

    return (
      !address.logradouro.trim() ||
      !address.numero.trim() ||
      !address.bairro.trim() ||
      !address.cidade.trim() ||
      !address.estado.trim() ||
      cepLimpo.length !== 8
    );
  };

  const handleSave = async () => {
    if (isFormInvalid()) {
      toast.current?.show({
        severity: "warn",
        summary: "Atenção",
        detail: "Preencha os campos obrigatórios e informe um CEP válido.",
        life: 3000,
      });

      return;
    }

    setSaving(true);

    const response = await AddressService.save({
      ...address,
      cep: address.cep.replace(/\D/g, ""),
      estado: address.estado.toUpperCase(),
    });

    setSaving(false);

    if (response.status === 201 || response.status === 200) {
      toast.current?.show({
        severity: "success",
        summary: "Sucesso",
        detail: "Endereço cadastrado com sucesso.",
        life: 3000,
      });

      setAddress(emptyAddress);
      loadAddresses();
    } else {
      toast.current?.show({
        severity: "error",
        summary: "Erro",
        detail: response.message || "Não foi possível cadastrar o endereço.",
        life: 3000,
      });
    }
  };

  return (
    <main className="p-5">
      <Toast ref={toast} />

      <section
        className="mb-4"
        style={{
          backgroundColor: "var(--trinity-navy)",
          color: "white",
          borderRadius: "14px",
          padding: "2rem",
        }}
      >
        <h1 className="m-0">Meus Endereços</h1>
        <p className="m-0 mt-2">
          Informe o CEP, busque o endereço automaticamente e complete os dados
          de entrega.
        </p>
      </section>

      <section className="grid">
        <div className="col-12 lg:col-5">
          <Card title="Novo endereço">
            <div className="grid">
              <div className="col-12 md:col-8">
                <label className="block mb-2 font-semibold">CEP *</label>
                <InputText
                  value={address.cep}
                  onChange={(e) => handleChange("cep", e.target.value)}
                  placeholder="85501-045"
                  maxLength={9}
                  className="w-full"
                />
              </div>

              <div className="col-12 md:col-4 flex align-items-end">
                <Button
                  label={searchingCep ? "Buscando..." : "Buscar CEP"}
                  icon={searchingCep ? "pi pi-spin pi-spinner" : "pi pi-search"}
                  className="w-full"
                  disabled={searchingCep}
                  onClick={handleSearchCep}
                />
              </div>

              <div className="col-12">
                <label className="block mb-2 font-semibold">Logradouro *</label>
                <InputText
                  value={address.logradouro}
                  onChange={(e) => handleChange("logradouro", e.target.value)}
                  placeholder="Rua, avenida..."
                  className="w-full"
                />
              </div>

              <div className="col-12 md:col-4">
                <label className="block mb-2 font-semibold">Número *</label>
                <InputText
                  value={address.numero}
                  onChange={(e) => handleChange("numero", e.target.value)}
                  placeholder="123"
                  className="w-full"
                />
              </div>

              <div className="col-12 md:col-8">
                <label className="block mb-2 font-semibold">Complemento</label>
                <InputText
                  value={address.complemento}
                  onChange={(e) => handleChange("complemento", e.target.value)}
                  placeholder="Casa, apto, bloco..."
                  className="w-full"
                />
              </div>

              <div className="col-12">
                <label className="block mb-2 font-semibold">Bairro *</label>
                <InputText
                  value={address.bairro}
                  onChange={(e) => handleChange("bairro", e.target.value)}
                  placeholder="Centro"
                  className="w-full"
                />
              </div>

              <div className="col-12 md:col-8">
                <label className="block mb-2 font-semibold">Cidade *</label>
                <InputText
                  value={address.cidade}
                  onChange={(e) => handleChange("cidade", e.target.value)}
                  placeholder="Pato Branco"
                  className="w-full"
                />
              </div>

              <div className="col-12 md:col-4">
                <label className="block mb-2 font-semibold">Estado *</label>
                <InputText
                  value={address.estado}
                  onChange={(e) => handleChange("estado", e.target.value)}
                  placeholder="PR"
                  maxLength={2}
                  className="w-full"
                />
              </div>

              <div className="col-12">
                <Button
                  label={saving ? "Salvando..." : "Cadastrar endereço"}
                  icon={saving ? "pi pi-spin pi-spinner" : "pi pi-save"}
                  className="w-full"
                  disabled={saving}
                  onClick={handleSave}
                />
              </div>
            </div>
          </Card>
        </div>

        <div className="col-12 lg:col-7">
          <Card title="Endereços cadastrados">
            {addresses.length === 0 ? (
              <div>
                <p>Nenhum endereço cadastrado ainda.</p>
                <p className="m-0">
                  Cadastre um endereço para conseguir finalizar pedidos no
                  carrinho.
                </p>
              </div>
            ) : (
              <div className="flex flex-column gap-3">
                {addresses.map((item) => (
                  <div
                    key={item.id}
                    style={{
                      border: "1px solid #e5e7eb",
                      borderRadius: "10px",
                      padding: "1rem",
                      backgroundColor: "white",
                    }}
                  >
                    <h3 className="m-0">
                      {item.logradouro}, {item.numero}
                    </h3>

                    <p className="m-0 mt-2">
                      {item.complemento && `${item.complemento} - `}
                      {item.bairro}
                    </p>

                    <p className="m-0 mt-1">
                      {item.cidade}/{item.estado} - CEP {formatCep(item.cep)}
                    </p>
                  </div>
                ))}
              </div>
            )}

            <div className="flex gap-2 mt-4 flex-wrap">
              <Button
                label="Ir para o carrinho"
                icon="pi pi-shopping-cart"
                onClick={() => navigate("/carrinho")}
              />

              <Button
                label="Ver jogos"
                icon="pi pi-box"
                severity="secondary"
                outlined
                onClick={() => navigate("/produtos")}
              />
            </div>
          </Card>
        </div>
      </section>
    </main>
  );
};