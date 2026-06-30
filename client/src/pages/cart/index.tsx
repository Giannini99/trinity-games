import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import { Button } from "primereact/button";
import { Card } from "primereact/card";
import { Dropdown } from "primereact/dropdown";
import { InputNumber } from "primereact/inputnumber";
import { Toast } from "primereact/toast";

import type { IAddress, ICartItem, IOrderRequest } from "@/commons/types";
import AddressService from "@/services/address-service";
import CartService from "@/services/cart-service";
import OrderService from "@/services/order-service";
import FreightService from "@/services/freight-service";

const CartPage = () => {
  const [items, setItems] = useState<ICartItem[]>([]);
  const [addresses, setAddresses] = useState<IAddress[]>([]);
  const [selectedAddressId, setSelectedAddressId] = useState<number | null>(
    null
  );
  const [finishing, setFinishing] = useState(false);
  const [frete, setFrete] = useState(0);
  const [calculatingFreight, setCalculatingFreight] = useState(false);

  const toast = useRef<Toast>(null);
  const navigate = useNavigate();

  useEffect(() => {
    loadCart();
    loadAddresses();
  }, []);

  const loadCart = () => {
    setItems(CartService.getCart());
  };

  const loadAddresses = async () => {
    const response = await AddressService.findAll();

    if (response.status === 200 && Array.isArray(response.data)) {
      const data = response.data as IAddress[];

      setAddresses(data);

      if (data.length > 0) {
        setSelectedAddressId(data[0].id ?? null);
      }
    }
  };

  const selectedAddress = addresses.find(
    (address) => address.id === selectedAddressId
  );

  useEffect(() => {
    const calculateFreight = async () => {
      if (!selectedAddress?.cep) {
        setFrete(0);
        return;
      }

      setCalculatingFreight(true);

      const response = await FreightService.calculate(selectedAddress.cep);

      setCalculatingFreight(false);

      if (response.status === 200 && response.data) {
        const data = response.data as { cep: string; valor: number };
        setFrete(Number(data.valor));
      } else {
        setFrete(0);

        toast.current?.show({
          severity: "warn",
          summary: "Frete",
          detail: "Não foi possível calcular o frete.",
          life: 3000,
        });
      }
    };

    calculateFreight();
  }, [selectedAddress?.cep]);

  const addressOptions = addresses.map((address) => ({
    ...address,
    label: `${address.logradouro}, ${address.numero} - ${address.cidade}/${address.estado} (${address.cep})`,
  }));

  const formatPrice = (price: number) => {
    return price.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
  };

  const handleQuantityChange = (productId: number, quantidade: number) => {
    CartService.updateQuantity(productId, quantidade);
    loadCart();
  };

  const handleRemove = (productId: number) => {
    CartService.removeFromCart(productId);
    loadCart();
  };

  const handleClear = () => {
    if (confirm("Deseja limpar o carrinho?")) {
      CartService.clearCart();
      loadCart();
    }
  };

  const handleFinishOrder = async () => {
    if (finishing) {
      return;
    }

    if (items.length === 0) {
      toast.current?.show({
        severity: "warn",
        summary: "Carrinho vazio",
        detail: "Adicione itens ao carrinho antes de finalizar.",
        life: 3000,
      });

      return;
    }

    if (!selectedAddressId) {
      toast.current?.show({
        severity: "warn",
        summary: "Endereço obrigatório",
        detail: "Selecione ou cadastre um endereço de entrega.",
        life: 3000,
      });

      return;
    }

    const order: IOrderRequest = {
      enderecoId: selectedAddressId,
      itens: items.map((item) => ({
        produtoId: item.product.id!,
        quantidade: item.quantidade,
      })),
    };

    setFinishing(true);

    const response = await OrderService.create(order);

    setFinishing(false);

    if (response.status === 201 || response.status === 200) {
      CartService.clearCart();
      loadCart();

      toast.current?.show({
        severity: "success",
        summary: "Pedido finalizado",
        detail: "Seu pedido foi criado com sucesso.",
        life: 2500,
      });

      setTimeout(() => {
        navigate("/pedidos");
      }, 800);
    } else {
      toast.current?.show({
        severity: "error",
        summary: "Erro",
        detail: response.message || "Não foi possível finalizar o pedido.",
        life: 3000,
      });
    }
  };

  const subtotal = items.reduce(
    (sum, item) => sum + item.product.preco * item.quantidade,
    0
  );

  const total = subtotal + frete;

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
        <h1 className="m-0">Carrinho</h1>
        <p className="m-0 mt-2">
          Confira os jogos adicionados, escolha o endereço e finalize seu pedido.
        </p>
      </section>

      {items.length === 0 ? (
        <Card>
          <div className="text-center p-4">
            <h2>Carrinho vazio</h2>
            <p>Adicione jogos ao carrinho para continuar.</p>

            <Button
              label="Ver jogos"
              icon="pi pi-box"
              onClick={() => navigate("/produtos")}
            />
          </div>
        </Card>
      ) : (
        <section className="grid">
          <div className="col-12 lg:col-8">
            <div className="flex flex-column gap-3">
              {items.map((item) => (
                <Card key={item.product.id}>
                  <div className="grid align-items-center">
                    <div className="col-12 md:col-2">
                      {item.product.urlImagem ? (
                        <img
                          src={item.product.urlImagem}
                          alt={item.product.nome}
                          style={{
                            width: "100%",
                            height: "100px",
                            objectFit: "cover",
                            borderRadius: "8px",
                          }}
                          onError={(e) => {
                            e.currentTarget.src = "/logo-trinity.png";
                            e.currentTarget.style.objectFit = "contain";
                            e.currentTarget.style.padding = "1rem";
                            e.currentTarget.style.backgroundColor =
                              "var(--trinity-gray)";
                          }}
                        />
                      ) : (
                        <div
                          style={{
                            height: "100px",
                            backgroundColor: "var(--trinity-gray)",
                            borderRadius: "8px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                          }}
                        >
                          <img
                            src="/logo-trinity.png"
                            alt="Trinity Games"
                            style={{
                              height: "70px",
                              width: "auto",
                              objectFit: "contain",
                              opacity: 0.85,
                            }}
                          />
                        </div>
                      )}
                    </div>

                    <div className="col-12 md:col-4">
                      <h3 className="m-0">{item.product.nome}</h3>
                      <p className="m-0 mt-2">
                        {item.product.categoria?.nome ?? "Sem categoria"}
                      </p>
                    </div>

                    <div className="col-12 md:col-2">
                      <strong>{formatPrice(item.product.preco)}</strong>
                    </div>

                    <div className="col-12 md:col-2">
                      <InputNumber
                        value={item.quantidade}
                        min={1}
                        showButtons
                        buttonLayout="horizontal"
                        decrementButtonClassName="p-button-secondary"
                        incrementButtonClassName="p-button-secondary"
                        incrementButtonIcon="pi pi-plus"
                        decrementButtonIcon="pi pi-minus"
                        onValueChange={(e) =>
                          handleQuantityChange(
                            item.product.id!,
                            Number(e.value ?? 1)
                          )
                        }
                        inputStyle={{ width: "60px", textAlign: "center" }}
                      />
                    </div>

                    <div className="col-12 md:col-2 text-right">
                      <Button
                        icon="pi pi-trash"
                        severity="danger"
                        outlined
                        onClick={() => handleRemove(item.product.id!)}
                      />
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>

          <div className="col-12 lg:col-4">
            <Card title="Entrega">
              {addresses.length === 0 ? (
                <div>
                  <p>Nenhum endereço cadastrado.</p>

                  <Button
                    label="Cadastrar endereço"
                    icon="pi pi-map-marker"
                    className="w-full"
                    onClick={() => navigate("/enderecos")}
                  />
                </div>
              ) : (
                <>
                  <label className="block mb-2 font-semibold">
                    Endereço de entrega
                  </label>

                  <Dropdown
                    value={selectedAddressId}
                    options={addressOptions}
                    optionLabel="label"
                    optionValue="id"
                    placeholder="Selecione um endereço"
                    className="w-full mb-3"
                    onChange={(e) => setSelectedAddressId(e.value)}
                  />

                  <Button
                    label="Cadastrar outro endereço"
                    icon="pi pi-plus"
                    severity="secondary"
                    outlined
                    className="w-full"
                    onClick={() => navigate("/enderecos")}
                  />
                </>
              )}
            </Card>

            <Card title="Resumo do pedido" className="mt-3">
              <div className="flex justify-content-between mb-3">
                <span>Itens:</span>
                <strong>
                  {items.reduce((sum, item) => sum + item.quantidade, 0)}
                </strong>
              </div>

              <div className="flex justify-content-between mb-3">
                <span>Subtotal:</span>
                <strong>{formatPrice(subtotal)}</strong>
              </div>

              <div className="flex justify-content-between mb-3">
                <span>Frete:</span>
                <strong>
                  {calculatingFreight ? "Calculando..." : formatPrice(frete)}
                </strong>
              </div>

              <div className="flex justify-content-between mb-4">
                <span>Total:</span>
                <strong
                  style={{
                    color: "var(--trinity-navy)",
                    fontSize: "1.4rem",
                  }}
                >
                  {calculatingFreight ? "Calculando..." : formatPrice(total)}
                </strong>
              </div>

              <Button
                label={finishing ? "Finalizando..." : "Finalizar pedido"}
                icon={finishing ? "pi pi-spin pi-spinner" : "pi pi-check"}
                className="w-full mb-2"
                disabled={addresses.length === 0 || finishing || calculatingFreight}
                onClick={handleFinishOrder}
              />

              <Button
                label="Continuar comprando"
                icon="pi pi-arrow-left"
                severity="secondary"
                outlined
                className="w-full mb-2"
                onClick={() => navigate("/produtos")}
              />

              <Button
                label="Limpar carrinho"
                icon="pi pi-trash"
                severity="danger"
                text
                className="w-full"
                onClick={handleClear}
              />
            </Card>
          </div>
        </section>
      )}
    </main>
  );
};

export { CartPage };
export default CartPage;