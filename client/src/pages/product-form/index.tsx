import { useEffect, useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";

import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";
import { InputNumber } from "primereact/inputnumber";
import { Dropdown } from "primereact/dropdown";
import { Toast } from "primereact/toast";
import { Card } from "primereact/card";

import type { ICategory, IProduct } from "@/commons/types";
import CategoryService from "@/services/category-service";
import ProductService from "@/services/product-service";

export const ProductFormPage = () => {
    const { id } = useParams<{ id: string }>();
    const isEdit = !!id;

    const [loading, setLoading] = useState(false);
    const [categories, setCategories] = useState<ICategory[]>([]);

    const toast = useRef<Toast>(null);
    const navigate = useNavigate();

    const { findAll } = CategoryService;
    const { save, findById } = ProductService;

    const {
        control,
        handleSubmit,
        reset,
        formState: { errors, isSubmitting },
    } = useForm<IProduct>({
        defaultValues: {
            nome: "",
            descricao: "",
            preco: 0,
            urlImagem: "",
            categoria: undefined,
        },
    });

    useEffect(() => {
        loadInitialData();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [id]);

    const loadInitialData = async () => {
        setLoading(true);

        try {
            const categoryResponse = await findAll();

            let loadedCategories: ICategory[] = [];

            if (
                categoryResponse.status === 200 &&
                Array.isArray(categoryResponse.data)
            ) {
                loadedCategories = categoryResponse.data as ICategory[];
                setCategories(loadedCategories);
            }

            if (isEdit && id) {
                const productResponse = await findById(Number(id));

                if (productResponse.status === 200 && productResponse.data) {
                    const product = productResponse.data as IProduct;

                    const selectedCategory = loadedCategories.find(
                        (category) => category.id === product.categoria?.id
                    );

                    reset({
                        id: product.id,
                        nome: product.nome ?? "",
                        descricao: product.descricao ?? "",
                        preco: product.preco ?? 0,
                        urlImagem: product.urlImagem ?? "",
                        categoria: selectedCategory ?? product.categoria,
                    });
                } else {
                    toast.current?.show({
                        severity: "error",
                        summary: "Erro",
                        detail: "Não foi possível carregar o jogo.",
                        life: 3000,
                    });
                }
            }
        } catch (error) {
            console.error("Erro ao carregar dados do formulário:", error);

            toast.current?.show({
                severity: "error",
                summary: "Erro",
                detail: "Erro ao carregar dados do formulário.",
                life: 3000,
            });
        } finally {
            setLoading(false);
        }
    };

    const onSubmit = async (data: IProduct) => {
        setLoading(true);

        const productToSave: IProduct = {
            ...data,
            id: isEdit && id ? Number(id) : undefined,
        };

        try {
            const response = await save(productToSave);

            if (
                response.status === 200 ||
                response.status === 201 ||
                response.status === 204
            ) {
                toast.current?.show({
                    severity: "success",
                    summary: "Sucesso",
                    detail: isEdit
                        ? "Jogo atualizado com sucesso."
                        : "Jogo cadastrado com sucesso.",
                    life: 3000,
                });

                setTimeout(() => {
                    navigate("/produtos");
                }, 1000);
            } else {
                toast.current?.show({
                    severity: "error",
                    summary: "Erro",
                    detail:
                        response.status === 403
                            ? "Você não tem permissão para salvar jogos."
                            : response.message || "Não foi possível salvar o jogo.",
                    life: 3000,
                });
            }
        } catch (error) {
            console.error("Erro ao salvar jogo:", error);

            toast.current?.show({
                severity: "error",
                summary: "Erro",
                detail: "Erro ao salvar jogo.",
                life: 3000,
            });
        } finally {
            setLoading(false);
        }
    };

    if (loading && isEdit) {
        return (
            <main className="p-5">
                <p>Carregando jogo...</p>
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
                <h1 className="m-0">{isEdit ? "Editar Jogo" : "Novo Jogo"}</h1>
                <p className="m-0 mt-2">
                    {isEdit
                        ? "Atualize as informações do jogo selecionado."
                        : "Cadastre um novo jogo de cartas ou tabuleiro."}
                </p>
            </div>

            <Card className="max-w-40rem">
                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="flex flex-column gap-3"
                >
                    <div>
                        <label htmlFor="nome" className="block mb-2">
                            Nome do jogo
                        </label>

                        <Controller
                            name="nome"
                            control={control}
                            rules={{ required: "Informe o nome do jogo" }}
                            render={({ field }) => (
                                <InputText
                                    id="nome"
                                    {...field}
                                    className={errors.nome ? "p-invalid w-full" : "w-full"}
                                />
                            )}
                        />

                        {errors.nome && (
                            <small className="p-error">{errors.nome.message}</small>
                        )}
                    </div>

                    <div>
                        <label htmlFor="descricao" className="block mb-2">
                            Descrição
                        </label>

                        <Controller
                            name="descricao"
                            control={control}
                            rules={{ required: "Informe a descrição do jogo" }}
                            render={({ field }) => (
                                <InputText
                                    id="descricao"
                                    {...field}
                                    className={errors.descricao ? "p-invalid w-full" : "w-full"}
                                />
                            )}
                        />

                        {errors.descricao && (
                            <small className="p-error">{errors.descricao.message}</small>
                        )}
                    </div>

                    <div>
                        <label htmlFor="preco" className="block mb-2">
                            Preço
                        </label>

                        <Controller
                            name="preco"
                            control={control}
                            rules={{ required: "Informe o preço" }}
                            render={({ field }) => (
                                <InputNumber
                                    id="preco"
                                    value={field.value ?? 0}
                                    onValueChange={(e) => field.onChange(e.value ?? 0)}
                                    mode="currency"
                                    currency="BRL"
                                    locale="pt-BR"
                                    className={errors.preco ? "p-invalid w-full" : "w-full"}
                                />
                            )}
                        />

                        {errors.preco && (
                            <small className="p-error">{errors.preco.message}</small>
                        )}
                    </div>

                    <div>
                        <label htmlFor="urlImagem" className="block mb-2">
                            URL da imagem
                        </label>

                        <Controller
                            name="urlImagem"
                            control={control}
                            render={({ field }) => (
                                <InputText
                                    id="urlImagem"
                                    {...field}
                                    value={field.value ?? ""}
                                    className="w-full"
                                    placeholder="https://..."
                                />
                            )}
                        />
                    </div>

                    <div>
                        <label htmlFor="categoria" className="block mb-2">
                            Categoria
                        </label>

                        <Controller
                            name="categoria"
                            control={control}
                            rules={{ required: "Selecione uma categoria" }}
                            render={({ field }) => (
                                <Dropdown
                                    id="categoria"
                                    value={field.value}
                                    options={categories}
                                    optionLabel="nome"
                                    placeholder="Selecione uma categoria"
                                    onChange={(e) => field.onChange(e.value)}
                                    className={errors.categoria ? "p-invalid w-full" : "w-full"}
                                />
                            )}
                        />

                        {errors.categoria && (
                            <small className="p-error">{errors.categoria.message}</small>
                        )}
                    </div>

                    <div className="flex gap-2 justify-content-end mt-3">
                        <Button
                            type="button"
                            label="Cancelar"
                            severity="secondary"
                            onClick={() => navigate("/produtos")}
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