import { Button } from "primereact/button";
import { Card } from "primereact/card";
import { useNavigate } from "react-router-dom";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <main
      className="flex justify-content-center align-items-center p-4"
      style={{
        minHeight: "70vh",
      }}
    >
      <Card
        className="w-full sm:w-30rem text-center shadow-3"
        style={{
          borderRadius: "18px",
        }}
      >
        <img
          src="/logo-trinity.png"
          alt="Trinity Games"
          style={{
            height: "120px",
            width: "auto",
            objectFit: "contain",
            marginBottom: "1rem",
          }}
        />

        <h1
          className="m-0"
          style={{
            color: "var(--trinity-navy)",
            fontSize: "3rem",
          }}
        >
          404
        </h1>

        <h2 className="mt-2 mb-2">Página não encontrada</h2>

        <p
          className="mb-4"
          style={{
            color: "var(--trinity-dark-gray)",
          }}
        >
          A página que você tentou acessar não existe ou foi removida.
        </p>

        <div className="flex gap-2 justify-content-center flex-wrap">
          <Button
            label="Voltar para Home"
            icon="pi pi-home"
            onClick={() => navigate("/")}
          />

          <Button
            label="Ver catálogo"
            icon="pi pi-box"
            severity="secondary"
            outlined
            onClick={() => navigate("/produtos")}
          />
        </div>
      </Card>
    </main>
  );
};

const NotFoundPage = NotFound;

export { NotFound, NotFoundPage };
export default NotFound;