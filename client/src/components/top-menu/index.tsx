import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import { Menubar } from "primereact/menubar";
import { Menu } from "primereact/menu";
import type { MenuItem } from "primereact/menuitem";
import { Button } from "primereact/button";
import { Avatar } from "primereact/avatar";

import { useAuth } from "@/context/hooks/use-auth";
import CartService from "@/services/cart-service";

export default function TopMenu() {
  const navigate = useNavigate();
  const userMenuRef = useRef<Menu>(null);

  const [cartCount, setCartCount] = useState(0);

  const { authenticated, authenticatedUser, handleLogout } = useAuth();

  const isAdmin =
    authenticatedUser?.username === "admin" ||
    authenticatedUser?.authorities?.some(
      (auth) => auth.authority === "ROLE_ADMIN"
    );

  useEffect(() => {
    const updateCartCount = () => {
      setCartCount(CartService.getTotalItems());
    };

    updateCartCount();

    window.addEventListener("cartUpdated", updateCartCount);

    return () => {
      window.removeEventListener("cartUpdated", updateCartCount);
    };
  }, []);

  const logout = () => {
    CartService.clearCart();
    handleLogout();
    navigate("/login");
  };

  const items: MenuItem[] = authenticated
    ? [
        ...(!isAdmin
          ? [
              {
                label: cartCount > 0 ? `Carrinho (${cartCount})` : "Carrinho",
                icon: "pi pi-shopping-cart",
                command: () => navigate("/carrinho"),
              },
              {
                label: "Jogos",
                icon: "pi pi-box",
                command: () => navigate("/produtos"),
              },
            ]
          : []),

        ...(isAdmin
          ? [
              {
                label: "Administração",
                icon: "pi pi-cog",
                items: [
                  {
                    label: "Jogos",
                    icon: "pi pi-box",
                    command: () => navigate("/produtos"),
                  },
                  {
                    label: "Novo Jogo",
                    icon: "pi pi-plus",
                    command: () => navigate("/produtos/novo"),
                  },
                  {
                    label: "Categorias",
                    icon: "pi pi-tags",
                    command: () => navigate("/categorias"),
                  },
                  {
                    label: "Nova Categoria",
                    icon: "pi pi-plus",
                    command: () => navigate("/categorias/nova"),
                  },
                ],
              },
            ]
          : []),
      ]
    : [];

  const userMenuItems: MenuItem[] = isAdmin
    ? [
        {
          label: "Sair",
          icon: "pi pi-sign-out",
          command: logout,
        },
      ]
    : [
        {
          label: "Meus Endereços",
          icon: "pi pi-map-marker",
          command: () => navigate("/enderecos"),
        },
        {
          label: "Meus Pedidos",
          icon: "pi pi-shopping-bag",
          command: () => navigate("/pedidos"),
        },
        {
          separator: true,
        },
        {
          label: "Sair",
          icon: "pi pi-sign-out",
          command: logout,
        },
      ];

  const start = (
    <button
      type="button"
      onClick={() => navigate("/")}
      title="Ir para Home"
      style={{
        border: "none",
        background: "transparent",
        padding: 0,
        cursor: "pointer",
        display: "flex",
        alignItems: "center",
      }}
    >
      <img
        src="/logo-trinity.png"
        alt="Trinity Games"
        style={{
          height: "48px",
          width: "auto",
          objectFit: "contain",
        }}
      />
    </button>
  );

  const end = authenticated ? (
    <div className="flex align-items-center gap-2">
      <Menu model={userMenuItems} popup ref={userMenuRef} />

      <Button
        text
        severity="secondary"
        className="trinity-user-button flex align-items-center gap-2"
        onClick={(event) => userMenuRef.current?.toggle(event)}
      >
        <span className="font-semibold">
          {authenticatedUser?.username ?? "Usuário"}
        </span>

        <Avatar
          label={authenticatedUser?.username?.charAt(0).toUpperCase() ?? "U"}
          shape="circle"
          style={{
            backgroundColor: "var(--trinity-blue)",
            color: "white",
          }}
        />

        <i className="pi pi-angle-down" />
      </Button>
    </div>
  ) : null;

  return <Menubar className="trinity-navbar" model={items} start={start} end={end} />;
}