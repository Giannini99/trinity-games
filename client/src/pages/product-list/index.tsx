import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import { Button } from "primereact/button";
import { Toast } from "primereact/toast";
import { Dropdown } from "primereact/dropdown";
import { Card } from "primereact/card";
import { InputText } from "primereact/inputtext";
import { Dialog } from "primereact/dialog";
import { Tag } from "primereact/tag";

import type { ICategory, IProduct } from "@/commons/types";
import ProductService from "@/services/product-service";
import CategoryService from "@/services/category-service";
import CartService from "@/services/cart-service";
import { useAuth } from "@/context/hooks/use-auth";

type SortOption = "menor-preco" | "maior-preco" | "";

export const ProductListPage = () => {
  const [products, setProducts] = useState<IProduct[]>([]);
  const [categories, setCategories] = useState<ICategory[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<ICategory | null>(
    null
  );
  const [sortOption, setSortOption] = useState<SortOption>("");
  const [search, setSearch] = useState("");
  const [selectedProduct, setSelectedProduct] = useState<IProduct | null>(null);

  const toast = useRef<Toast>(null);
  const navigate = useNavigate();

  const { authenticatedUser } = useAuth();

  const isAdmin =
    authenticatedUser?.username === "admin" ||
    authenticatedUser?.authorities?.some(
      (auth) => auth.authority === "ROLE_ADMIN"
    );

  const { findAll, remove } = ProductService;

  useEffect(() => {
    loadProducts();
    loadCategories();
  }, []);

  const loadProducts = async () => {
    const response = await findAll();

    if (response.status === 200 && Array.isArray(response.data)) {
      setProducts(response.data as IProduct[]);
    } else {
      toast.current?.show({
        severity: "error",
        summary: "Erro",
        detail: "Não foi possível carregar os jogos.",
        life: 3000,
      });
    }
  };

  const loadCategories = async () => {
    const response = await CategoryService.findAll();

    if (response.status === 200 && Array.isArray(response.data)) {
      setCategories(response.data as ICategory[]);
    }
  };

  const filteredProducts = products
    .filter((product) => {
      const matchesCategory = selectedCategory
        ? product.categoria?.id === selectedCategory.id
        : true;

      const matchesSearch = product.nome
        .toLowerCase()
        .includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    })
    .sort((a, b) => {
      if (sortOption === "menor-preco") {
        return a.preco - b.preco;
      }

      if (sortOption === "maior-preco") {
        return b.preco - a.preco;
      }

      return 0;
    });

  const formatPrice = (price: number) => {
    return price.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL",
    });
  };

  const clearFilters = () => {
    setSelectedCategory(null);
    setSortOption("");
    setSearch("");
  };

  const handleEdit = (product: IProduct) => {
    if (!product.id) return;

    navigate(`/produtos/${product.id}`);
  };

  const handleDelete = async (product: IProduct) => {
    if (!product.id) return;

    const confirmDelete = confirm(`Deseja remover "${product.nome}"?`);

    if (!confirmDelete) return;

    const response = await remove(product.id);

    if (response.status === 200 || response.status === 204) {
      setProducts((prev) => prev.filter((p) => p.id !== product.id));

      toast.current?.show({
        severity: "success",
        summary: "Sucesso",
        detail: "Produto removido com sucesso.",
        life: 3000,
      });
    } else {
      toast.current?.show({
        severity: "error",
        summary: "Erro",
        detail:
          response.status === 403
            ? "Você não tem permissão para remover produtos."
            : "Não foi possível remover o produto.",
        life: 3000,
      });
    }
  };

  const handleAddToCart = (product: IProduct) => {
    CartService.addToCart(product);

    toast.current?.show({
      severity: "success",
      summary: "Carrinho",
      detail: `${product.nome} adicionado ao carrinho.`,
      life: 2500,
    });
  };

  const imageTemplate = (product: IProduct) => {
    if (!product.urlImagem) {
      return (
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
      );
    }

    return (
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
          e.currentTarget.style.backgroundColor = "var(--trinity-gray)";
        }}
      />
    );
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
        <h1 className="m-0">Catálogo de Jogos</h1>
        <p className="m-0 mt-2">
          Explore os jogos de cartas e tabuleiro disponíveis na Trinity.
        </p>
      </section>

      <section className="grid mb-4">
        <div className="col-12 md:col-4">
          <label className="block mb-2 font-semibold">Buscar jogo</label>

          <div style={{ position: "relative", width: "100%" }}>
            <i
              className="pi pi-search"
              style={{
                position: "absolute",
                left: "14px",
                top: "50%",
                transform: "translateY(-50%)",
                color: "var(--trinity-dark-gray)",
                zIndex: 1,
              }}
            />

            <InputText
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Digite o nome do jogo"
              className="w-full"
              style={{
                paddingLeft: "2.6rem",
              }}
            />
          </div>
        </div>

        <div className="col-12 md:col-3">
          <label className="block mb-2 font-semibold">Categoria</label>

          <Dropdown
            value={selectedCategory}
            options={categories}
            optionLabel="nome"
            placeholder="Todas as categorias"
            showClear
            className="w-full"
            onChange={(e) => setSelectedCategory(e.value)}
          />
        </div>

        <div className="col-12 md:col-3">
          <label className="block mb-2 font-semibold">Ordenar por preço</label>

          <Dropdown
            value={sortOption}
            options={[
              { label: "Menor preço", value: "menor-preco" },
              { label: "Maior preço", value: "maior-preco" },
            ]}
            placeholder="Sem ordenação"
            showClear
            className="w-full"
            onChange={(e) => setSortOption(e.value ?? "")}
          />
        </div>

        <div className="col-12 md:col-2 flex align-items-end gap-2">
          <Button
            label="Limpar"
            icon="pi pi-filter-slash"
            severity="secondary"
            outlined
            className="w-full"
            onClick={clearFilters}
          />
        </div>
      </section>

      {isAdmin && (
        <div className="flex justify-content-end mb-4">
          <Button
            label="Novo Jogo"
            icon="pi pi-plus"
            onClick={() => navigate("/produtos/novo")}
          />
        </div>
      )}

      {filteredProducts.length === 0 ? (
        <Card>
          <p>Nenhum jogo encontrado com os filtros selecionados.</p>
        </Card>
      ) : (
        <section className="grid">
          {filteredProducts.map((product) => (
            <div key={product.id} className="col-12 sm:col-6 lg:col-4 xl:col-3">
              <Card
                title={product.nome}
                subTitle={product.categoria?.nome ?? "Sem categoria"}
                className="h-full shadow-2"
                header={imageTemplate(product)}
              >
                <p
                  style={{
                    minHeight: "48px",
                    color: "var(--trinity-dark-gray)",
                  }}
                >
                  {product.descricao}
                </p>

                <h2
                  style={{
                    color: "var(--trinity-navy)",
                    marginTop: "1rem",
                  }}
                >
                  {formatPrice(product.preco)}
                </h2>

                <div className="flex gap-2 mt-3">
                  <Button
                    label="Ver detalhes"
                    icon="pi pi-eye"
                    outlined
                    className="flex-1"
                    onClick={() => setSelectedProduct(product)}
                  />

                  {!isAdmin && (
                    <Button
                      label="Adicionar"
                      icon="pi pi-shopping-cart"
                      className="flex-1"
                      onClick={() => handleAddToCart(product)}
                    />
                  )}
                </div>

                {isAdmin && (
                  <div className="flex gap-2 mt-3">
                    <Button
                      label="Editar"
                      icon="pi pi-pencil"
                      severity="info"
                      outlined
                      className="flex-1"
                      onClick={() => handleEdit(product)}
                    />

                    <Button
                      label="Excluir"
                      icon="pi pi-trash"
                      severity="danger"
                      outlined
                      className="flex-1"
                      onClick={() => handleDelete(product)}
                    />
                  </div>
                )}
              </Card>
            </div>
          ))}
        </section>
      )}

      <Dialog
        header={selectedProduct?.nome}
        visible={!!selectedProduct}
        style={{ width: "90%", maxWidth: "700px" }}
        modal
        onHide={() => setSelectedProduct(null)}
      >
        {selectedProduct && (
          <div className="grid">
            <div className="col-12 md:col-5">
              {imageTemplate(selectedProduct)}
            </div>

            <div className="col-12 md:col-7">
              <Tag
                value={selectedProduct.categoria?.nome ?? "Sem categoria"}
                severity="info"
                className="mb-3"
              />

              <p style={{ color: "var(--trinity-dark-gray)" }}>
                {selectedProduct.descricao}
              </p>

              <h2 style={{ color: "var(--trinity-navy)" }}>
                {formatPrice(selectedProduct.preco)}
              </h2>

              {!isAdmin && (
                <div className="flex gap-2 mt-4">
                  <Button
                    label="Adicionar ao carrinho"
                    icon="pi pi-shopping-cart"
                    onClick={() => {
                      handleAddToCart(selectedProduct);
                      setSelectedProduct(null);
                    }}
                  />
                </div>
              )}

              {isAdmin && (
                <div className="flex gap-2 mt-3">
                  <Button
                    label="Editar"
                    icon="pi pi-pencil"
                    severity="info"
                    onClick={() => {
                      setSelectedProduct(null);
                      handleEdit(selectedProduct);
                    }}
                  />

                  <Button
                    label="Excluir"
                    icon="pi pi-trash"
                    severity="danger"
                    outlined
                    onClick={() => {
                      handleDelete(selectedProduct);
                      setSelectedProduct(null);
                    }}
                  />
                </div>
              )}
            </div>
          </div>
        )}
      </Dialog>
    </main>
  );
};