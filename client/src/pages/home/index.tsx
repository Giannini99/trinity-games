import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { Card } from "primereact/card";
import { Button } from "primereact/button";
import { Carousel } from "primereact/carousel";

import ProductService from "@/services/product-service";

import type { IProduct } from "@/commons/types";

const HomePage = () => {
  const [products, setProducts] = useState<IProduct[]>([]);

  const navigate = useNavigate();

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = async () => {
    const productResponse = await ProductService.findAll();

    if (productResponse.status === 200 && Array.isArray(productResponse.data)) {
      setProducts(productResponse.data as IProduct[]);
    }
  };

  const banners = [
    {
      title: "Aventuras te esperam!",
      subtitle: "Jogos de cartas e tabuleiro",
      description: "Explore títulos para jogar com amigos, família e grupos.",
      image: "/banners/banner-1.png",
      buttonLabel: "Ver catálogo",
      route: "/produtos",
    },
    {
      title: "Promoções especiais",
      subtitle: "Ofertas Trinity Games",
      description: "Encontre jogos selecionados para completar sua coleção.",
      image: "/banners/banner-2.png",
      buttonLabel: "Comprar agora",
      route: "/produtos",
    },
    {
      title: "Diversão para todos",
      subtitle: "Cartas, estratégia e party games",
      description: "Escolha seu próximo jogo favorito na Trinity.",
      image: "/banners/banner-3.png",
      buttonLabel: "Explorar jogos",
      route: "/produtos",
    },
  ];

  const bannerTemplate = (banner: (typeof banners)[0]) => {
    return (
      <section
        style={{
          position: "relative",
          color: "white",
          borderRadius: "18px",
          minHeight: "360px",
          overflow: "hidden",
          backgroundImage: `linear-gradient(
            90deg,
            rgba(11, 31, 58, 0.88) 0%,
            rgba(11, 31, 58, 0.55) 45%,
            rgba(11, 31, 58, 0.25) 100%
          ), url(${banner.image})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          display: "flex",
          alignItems: "center",
          padding: "3rem",
        }}
      >
        <div style={{ maxWidth: "560px" }}>
          <p
            className="m-0 mb-2"
            style={{
              color: "var(--trinity-light-blue)",
              fontWeight: "bold",
              textTransform: "uppercase",
              letterSpacing: "1px",
            }}
          >
            {banner.subtitle}
          </p>

          <h1
            className="m-0"
            style={{
              fontSize: "3rem",
              lineHeight: "1.1",
              fontWeight: "bold",
            }}
          >
            {banner.title}
          </h1>

          <p
            className="mt-3 mb-4"
            style={{
              fontSize: "1.2rem",
              lineHeight: "1.5",
            }}
          >
            {banner.description}
          </p>

          <Button
            label={banner.buttonLabel}
            icon="pi pi-arrow-right"
            onClick={() => navigate(banner.route)}
          />
        </div>
      </section>
    );
  };

  const productTemplate = (product: IProduct) => {
    return (
      <div className="p-3">
        <Card
          title={product.nome}
          subTitle={product.categoria?.nome ?? "Sem categoria"}
          className="h-full shadow-2"
          header={
            product.urlImagem ? (
              <img
                src={product.urlImagem}
                alt={product.nome}
                style={{
                  width: "100%",
                  height: "220px",
                  objectFit: "cover",
                  borderTopLeftRadius: "6px",
                  borderTopRightRadius: "6px",
                }}
                onError={(e) => {
                  e.currentTarget.src = "/logo-trinity.png";
                  e.currentTarget.style.objectFit = "contain";
                  e.currentTarget.style.padding = "2rem";
                  e.currentTarget.style.backgroundColor =
                    "var(--trinity-gray)";
                }}
              />
            ) : (
              <div
                style={{
                  height: "220px",
                  backgroundColor: "var(--trinity-gray)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  borderTopLeftRadius: "6px",
                  borderTopRightRadius: "6px",
                }}
              >
                <img
                  src="/logo-trinity.png"
                  alt="Trinity Games"
                  style={{
                    height: "130px",
                    width: "auto",
                    objectFit: "contain",
                    opacity: 0.85,
                  }}
                />
              </div>
            )
          }
        >
          <p
            style={{
              color: "var(--trinity-dark-gray)",
              minHeight: "48px",
            }}
          >
            {product.descricao}
          </p>

          <h2 style={{ color: "var(--trinity-navy)" }}>
            {product.preco.toLocaleString("pt-BR", {
              style: "currency",
              currency: "BRL",
            })}
          </h2>

          <Button
            label="Ver catálogo"
            icon="pi pi-box"
            outlined
            className="w-full mt-2"
            onClick={() => navigate("/produtos")}
          />
        </Card>
      </div>
    );
  };

  const responsiveOptions = [
    {
      breakpoint: "1199px",
      numVisible: 3,
      numScroll: 1,
    },
    {
      breakpoint: "991px",
      numVisible: 2,
      numScroll: 1,
    },
    {
      breakpoint: "767px",
      numVisible: 1,
      numScroll: 1,
    },
  ];

  return (
    <main className="p-5">
      <section className="mb-5">
        <Carousel
          value={banners}
          itemTemplate={bannerTemplate}
          numVisible={1}
          numScroll={1}
          circular
          autoplayInterval={4500}
          showNavigators
          showIndicators
        />
      </section>

      <section className="mb-5">
        <div className="flex justify-content-between align-items-center mb-3 flex-wrap gap-3">
          <div>
            <h2 className="m-0" style={{ color: "var(--trinity-navy)" }}>
              Jogos em destaque
            </h2>

            <p className="m-0 mt-1" style={{ color: "var(--trinity-dark-gray)" }}>
              Confira alguns jogos disponíveis no catálogo da Trinity Games.
            </p>
          </div>

          <Button
            label="Ver todos"
            icon="pi pi-box"
            outlined
            onClick={() => navigate("/produtos")}
          />
        </div>

        {products.length > 0 ? (
          <Carousel
            value={products}
            itemTemplate={productTemplate}
            numVisible={4}
            numScroll={1}
            responsiveOptions={responsiveOptions}
            circular
            autoplayInterval={5000}
          />
        ) : (
          <Card>
            <div className="text-center p-4">
              <img
                src="/logo-trinity.png"
                alt="Trinity Games"
                style={{
                  height: "100px",
                  width: "auto",
                  objectFit: "contain",
                  marginBottom: "1rem",
                }}
              />

              <h2>Nenhum jogo cadastrado ainda</h2>
              <p>Assim que houver jogos no catálogo, eles aparecerão aqui.</p>
            </div>
          </Card>
        )}
      </section>

      <section className="grid mb-5">
        <div className="col-12 md:col-3">
          <Card className="h-full text-center shadow-2">
            <i
              className="pi pi-truck"
              style={{
                fontSize: "2.5rem",
                color: "var(--trinity-blue)",
              }}
            />

            <h3>Entrega calculada</h3>
            <p className="m-0" style={{ color: "var(--trinity-dark-gray)" }}>
              Frete calculado com base no CEP do endereço selecionado.
            </p>
          </Card>
        </div>

        <div className="col-12 md:col-3">
          <Card className="h-full text-center shadow-2">
            <i
              className="pi pi-shield"
              style={{
                fontSize: "2.5rem",
                color: "var(--trinity-blue)",
              }}
            />

            <h3>Compra segura</h3>
            <p className="m-0" style={{ color: "var(--trinity-dark-gray)" }}>
              Acesso protegido por autenticação e controle de usuário.
            </p>
          </Card>
        </div>

        <div className="col-12 md:col-3">
          <Card className="h-full text-center shadow-2">
            <i
              className="pi pi-shopping-cart"
              style={{
                fontSize: "2.5rem",
                color: "var(--trinity-blue)",
              }}
            />

            <h3>Carrinho prático</h3>
            <p className="m-0" style={{ color: "var(--trinity-dark-gray)" }}>
              Adicione jogos, altere quantidades e finalize seu pedido.
            </p>
          </Card>
        </div>

        <div className="col-12 md:col-3">
          <Card className="h-full text-center shadow-2">
            <i
              className="pi pi-map-marker"
              style={{
                fontSize: "2.5rem",
                color: "var(--trinity-blue)",
              }}
            />

            <h3>Endereços salvos</h3>
            <p className="m-0" style={{ color: "var(--trinity-dark-gray)" }}>
              Cadastre endereços e selecione o destino na finalização.
            </p>
          </Card>
        </div>
      </section>

      <section className="mb-5">
        <Card
          style={{
            backgroundColor: "var(--trinity-navy)",
            color: "white",
            borderRadius: "16px",
          }}
        >
          <div className="grid align-items-center">
            <div className="col-12 md:col-8">
              <h2 className="mt-0">Sobre a Trinity Games</h2>

              <p className="mb-0" style={{ lineHeight: "1.6" }}>
                A Trinity Games é uma loja virtual focada em jogos de cartas e
                tabuleiro, oferecendo uma experiência simples para explorar o
                catálogo, montar o carrinho, cadastrar endereço e finalizar
                pedidos.
              </p>
            </div>

            <div className="col-12 md:col-4 text-center">
              <Button
                label="Conhecer catálogo"
                icon="pi pi-arrow-right"
                onClick={() => navigate("/produtos")}
              />
            </div>
          </div>
        </Card>
      </section>
    </main>
  );
};

export { HomePage };
export default HomePage;