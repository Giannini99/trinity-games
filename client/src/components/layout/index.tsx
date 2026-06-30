import { Outlet, useNavigate } from "react-router-dom";

import TopMenu from "@/components/top-menu";

function Layout() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        backgroundColor: "var(--trinity-page-blue)",
      }}
    >
      <TopMenu />

      <div
        style={{
          flex: 1,
          backgroundColor: "var(--trinity-page-blue)",
        }}
      >
        <Outlet />
      </div>

      <footer
        style={{
          backgroundColor: "var(--trinity-navy)",
          color: "white",
          padding: "2rem",
          marginTop: "2rem",
        }}
      >
        <div className="grid align-items-start">
          <div className="col-12 md:col-4">
            <img
              src="/logo-trinity.png"
              alt="Trinity Games"
              style={{
                height: "70px",
                width: "auto",
                objectFit: "contain",
                marginBottom: "1rem",
              }}
            />

            <p className="m-0" style={{ maxWidth: "360px" }}>
              Trinity Games é uma loja virtual especializada em jogos de cartas
              e tabuleiro, oferecendo uma experiência simples, segura e
              organizada.
            </p>
          </div>

          <div className="col-12 md:col-4">
            <h3 className="mt-0">Navegação</h3>

            <p
              className="m-0 mb-2 cursor-pointer"
              onClick={() => navigate("/produtos")}
            >
              Catálogo de jogos
            </p>

            <p
              className="m-0 cursor-pointer"
              onClick={() => navigate("/carrinho")}
            >
              Carrinho de compras
            </p>
          </div>

          <div className="col-12 md:col-4">
            <h3 className="mt-0">Atendimento</h3>

            <p className="m-0 mb-2">
              <strong>Telefone:</strong> (46) 99999-9999
            </p>

            <p className="m-0 mb-2">
              <strong>E-mail:</strong> contato@trinitygames.com
            </p>

            <p className="m-0">
              <strong>Horário:</strong> Segunda a sexta, das 09h às 18h
            </p>
          </div>
        </div>

        <div
          style={{
            borderTop: "1px solid rgba(255,255,255,0.2)",
            marginTop: "1.5rem",
            paddingTop: "1rem",
            textAlign: "center",
            fontSize: "0.9rem",
          }}
        >
          © 2026 Trinity Games — Todos os direitos reservados.
        </div>
      </footer>
    </div>
  );
}

export { Layout };
export default Layout;