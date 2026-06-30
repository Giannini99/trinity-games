import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import { Button } from "primereact/button";
import { Card } from "primereact/card";
import { Tag } from "primereact/tag";
import { Toast } from "primereact/toast";

import type { IOrder } from "@/commons/types";
import OrderService from "@/services/order-service";

export const OrderListPage = () => {
  const [orders, setOrders] = useState<IOrder[]>([]);
  const [loading, setLoading] = useState(true);

  const toast = useRef<Toast>(null);
  const navigate = useNavigate();

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    setLoading(true);

    const response = await OrderService.findAll();

    setLoading(false);

    if (response.status === 200 && Array.isArray(response.data)) {
      setOrders(response.data as IOrder[]);
    } else {
      toast.current?.show({
        severity: "error",
        summary: "Erro",
        detail: "Não foi possível carregar seus pedidos.",
        life: 3000,
      });
    }
  };

  const formatPrice = (price: number) => {
    return price.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
  };

  const formatDate = (date: string) => {
    return new Date(date).toLocaleString("pt-BR", {
      day: "2-digit",
      month: "2-digit",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const getStatusSeverity = (status: string) => {
    switch (status) {
      case "PENDENTE":
        return "warning";
      case "CONFIRMADO":
        return "info";
      case "ENVIADO":
        return "info";
      case "ENTREGUE":
        return "success";
      case "CANCELADO":
        return "danger";
      default:
        return "secondary";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "PENDENTE":
        return "Pendente";
      case "CONFIRMADO":
        return "Confirmado";
      case "ENVIADO":
        return "Enviado";
      case "ENTREGUE":
        return "Entregue";
      case "CANCELADO":
        return "Cancelado";
      default:
        return status;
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
        <h1 className="m-0">Meus Pedidos</h1>
        <p className="m-0 mt-2">
          Acompanhe os pedidos realizados na Trinity Games.
        </p>
      </section>

      {loading ? (
        <Card>
          <p>Carregando pedidos...</p>
        </Card>
      ) : orders.length === 0 ? (
        <Card>
          <div className="text-center p-4">
            <h2>Você ainda não possui pedidos</h2>
            <p>Adicione jogos ao carrinho e finalize sua primeira compra.</p>

            <Button
              label="Ver catálogo"
              icon="pi pi-box"
              onClick={() => navigate("/produtos")}
            />
          </div>
        </Card>
      ) : (
        <div className="flex flex-column gap-3">
          {orders.map((order) => (
            <Card key={order.id}>
              <div className="flex justify-content-between align-items-start flex-wrap gap-3">
                <div>
                  <h2 className="m-0">Pedido #{order.id}</h2>
                  <p className="m-0 mt-2">
                    Realizado em {formatDate(order.dataPedido)}
                  </p>
                </div>

                <Tag
                  value={getStatusLabel(order.status)}
                  severity={getStatusSeverity(order.status)}
                />
              </div>

              <hr />

              <div className="grid">
                <div className="col-12 md:col-7">
                  <h3>Itens do pedido</h3>

                  <div className="flex flex-column gap-2">
                    {order.itens.map((item) => (
                      <div
                        key={item.id}
                        className="flex justify-content-between gap-3"
                      >
                        <span>
                          {item.quantidade}x {item.produto.nome}
                        </span>

                        <strong>{formatPrice(item.subtotal)}</strong>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="col-12 md:col-5">
                  <h3>Endereço de entrega</h3>

                  <p className="m-0">
                    {order.endereco.logradouro}, {order.endereco.numero}
                  </p>

                  {order.endereco.complemento && (
                    <p className="m-0 mt-1">{order.endereco.complemento}</p>
                  )}

                  <p className="m-0 mt-1">
                    {order.endereco.bairro} - {order.endereco.cidade}/
                    {order.endereco.estado}
                  </p>

                  <p className="m-0 mt-1">CEP {order.endereco.cep}</p>
                </div>
              </div>

              <hr />

              <div className="flex justify-content-end">
                <div style={{ minWidth: "260px" }}>
                  <div className="flex justify-content-between mb-2">
                    <span>Subtotal:</span>
                    <strong>{formatPrice(order.subtotal)}</strong>
                  </div>

                  <div className="flex justify-content-between mb-2">
                    <span>Frete:</span>
                    <strong>{formatPrice(order.frete)}</strong>
                  </div>

                  <div className="flex justify-content-between">
                    <span>Total:</span>
                    <strong
                      style={{
                        color: "var(--trinity-navy)",
                        fontSize: "1.3rem",
                      }}
                    >
                      {formatPrice(order.total)}
                    </strong>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
      )}
    </main>
  );
};