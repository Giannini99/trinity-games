import { useEffect, useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";

import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";
import { Toast } from "primereact/toast";
import { Card } from "primereact/card";

import type { ICategory } from "@/commons/types";
import CategoryService from "@/services/category-service";

export const CategoryFormPage = () => {
  const { id } = useParams<{ id: string }>();
  const isEdit = !!id;

  const [loading, setLoading] = useState(false);
  const toast = useRef<Toast>(null);
  const navigate = useNavigate();

  const { save, findById } = CategoryService;

  const {
    control,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ICategory>({
    defaultValues: {
      nome: "",
    },
  });

  useEffect(() => {
    if (isEdit) {
      loadCategory();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const loadCategory = async () => {
    if (!id) return;

    setLoading(true);

    try {
      const response = await findById(Number(id));

      if (response.status === 200 && response.data) {
        reset(response.data as ICategory);
      } else {
        toast.current?.show({
          severity: "error",
          summary: "Erro",
          detail: "Não foi possível carregar a categoria.",
          life: 3000,
        });
      }
    } catch {
      toast.current?.show({
        severity: "error",
        summary: "Erro",
        detail: "Erro ao carregar categoria.",
        life: 3000,
      });
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = async (data: ICategory) => {
    setLoading(true);

    const categoryToSave: ICategory = {
      ...data,
      id: isEdit && id ? Number(id) : undefined,
    };

    try {
      const response = await save(categoryToSave);

      if (
        response.status === 200 ||
        response.status === 201 ||
        response.status === 204
      ) {
        toast.current?.show({
          severity: "success",
          summary: "Sucesso",
          detail: isEdit
            ? "Categoria atualizada com sucesso."
            : "Categoria cadastrada com sucesso.",
          life: 3000,
        });

        setTimeout(() => {
          navigate("/categorias");
        }, 1000);
      } else {
        toast.current?.show({
          severity: "error",
          summary: "Erro",
          detail:
            response.status === 403
              ? "Você não tem permissão para salvar categorias."
              : response.message || "Não foi possível salvar a categoria.",
          life: 3000,
        });
      }
    } catch {
      toast.current?.show({
        severity: "error",
        summary: "Erro",
        detail: "Erro ao salvar categoria.",
        life: 3000,
      });
    } finally {
      setLoading(false);
    }
  };

  if (loading && isEdit) {
    return (
      <main className="p-5">
        <p>Carregando categoria...</p>
      </main>
    );
  }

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
        <h1 className="m-0">
          {isEdit ? "Editar Categoria" : "Nova Categoria"}
        </h1>
        <p className="m-0 mt-2">
          {isEdit
            ? "Atualize as informações da categoria selecionada."
            : "Cadastre uma nova categoria para os jogos da Trinity."}
        </p>
      </div>

      <Card className="max-w-30rem">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-column gap-3"
        >
          <div>
            <label htmlFor="nome" className="block mb-2">
              Nome da categoria
            </label>

            <Controller
              name="nome"
              control={control}
              rules={{ required: "Informe o nome da categoria" }}
              render={({ field }) => (
                <InputText
                  id="nome"
                  {...field}
                  className={errors.nome ? "p-invalid w-full" : "w-full"}
                  placeholder="Ex: Jogos Cooperativos"
                />
              )}
            />

            {errors.nome && (
              <small className="p-error">{errors.nome.message}</small>
            )}
          </div>

          <div className="flex gap-2 justify-content-end mt-3">
            <Button
              type="button"
              label="Cancelar"
              severity="secondary"
              onClick={() => navigate("/categorias")}
              disabled={loading || isSubmitting}
            />

            <Button
              type="submit"
              label={isEdit ? "Atualizar" : "Salvar"}
              icon="pi pi-save"
              loading={loading || isSubmitting}
              disabled={loading || isSubmitting}
            />
          </div>
        </form>
      </Card>
    </main>
  );
};