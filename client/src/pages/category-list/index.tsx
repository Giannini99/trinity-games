import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";

import { DataTable } from "primereact/datatable";
import { Column } from "primereact/column";
import { Toast } from "primereact/toast";
import { Button } from "primereact/button";

import type { ICategory } from "@/commons/types";
import CategoryService from "@/services/category-service";

export const CategoryListPage = () => {
  const [categories, setCategories] = useState<ICategory[]>([]);
  const toast = useRef<Toast>(null);
  const navigate = useNavigate();

  const { findAll, remove } = CategoryService;

  useEffect(() => {
    loadCategories();
  }, []);

  const loadCategories = async () => {
    const response = await findAll();

    if (response.status === 200 && Array.isArray(response.data)) {
      setCategories(response.data as ICategory[]);
    } else {
      toast.current?.show({
        severity: "error",
        summary: "Erro",
        detail: "Não foi possível carregar as categorias.",
        life: 3000,
      });
    }
  };

  const handleEdit = (category: ICategory) => {
    if (!category.id) return;

    navigate(`/categorias/${category.id}`);
  };

  const handleDelete = async (category: ICategory) => {
    if (!category.id) return;

    const confirmDelete = confirm(`Deseja remover "${category.nome}"?`);

    if (!confirmDelete) return;

    const response = await remove(category.id);

    if (response.status === 200 || response.status === 204) {
      setCategories((prev) => prev.filter((c) => c.id !== category.id));

      toast.current?.show({
        severity: "success",
        summary: "Sucesso",
        detail: "Categoria removida com sucesso.",
        life: 3000,
      });
    } else {
      toast.current?.show({
        severity: "error",
        summary: "Erro",
        detail:
          response.status === 403
            ? "Você não tem permissão para remover categorias."
            : response.message || "Não foi possível remover a categoria.",
        life: 3000,
      });
    }
  };

  const actionTemplate = (category: ICategory) => {
    return (
      <div className="flex gap-2">
        <Button
          icon="pi pi-pencil"
          severity="info"
          text
          tooltip="Editar"
          onClick={() => handleEdit(category)}
        />

        <Button
          icon="pi pi-trash"
          severity="danger"
          text
          tooltip="Excluir"
          onClick={() => handleDelete(category)}
        />
      </div>
    );
  };

  return (
    <main className="p-5">
      <Toast ref={toast} />

      <div
        className="mb-4"
        style={{
          backgroundColor: "var(--trinity-navy)",
          color: "white",
          borderRadius: "14px",
          padding: "2rem",
        }}
      >
        <h1 className="m-0">Categorias</h1>
        <p className="m-0 mt-2">
          Lista de categorias cadastradas no banco de dados.
        </p>
      </div>

      <div className="flex justify-content-end mb-3">
        <Button
          label="Nova Categoria"
          icon="pi pi-plus"
          onClick={() => navigate("/categorias/nova")}
        />
      </div>

      <div className="card">
        <DataTable
          value={categories}
          stripedRows
          emptyMessage="Nenhuma categoria encontrada."
        >
          <Column field="id" header="ID" style={{ width: "100px" }} />
          <Column field="nome" header="Nome" />
          <Column header="Ações" body={actionTemplate} style={{ width: "160px" }} />
        </DataTable>
      </div>
    </main>
  );
};