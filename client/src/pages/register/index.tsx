import { useEffect, useRef, useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";

import { useAuth } from "@/context/hooks/use-auth";
import { InputText } from "primereact/inputtext";
import { Password } from "primereact/password";
import { Button } from "primereact/button";
import { Card } from "primereact/card";
import { Toast } from "primereact/toast";

import type { IUserRegister } from "@/commons/types";
import AuthService from "@/services/auth-service";

const RegisterPage = () => {
  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<IUserRegister>({
    defaultValues: {
      displayName: "",
      username: "",
      password: "",
    },
  });

  const [loading, setLoading] = useState(false);
  const toast = useRef<Toast>(null);
  const navigate = useNavigate();

  const { signup } = AuthService;
  const { authenticated } = useAuth();

  useEffect(() => {
    if (authenticated) {
      navigate("/", { replace: true });
    }
  }, [authenticated, navigate]);

  const onSubmit = async (data: IUserRegister) => {
    setLoading(true);

    try {
      const response = await signup(data);

      if ((response.status === 201 || response.status === 200) && response.data) {
        toast.current?.show({
          severity: "success",
          summary: "Sucesso",
          detail: "Usuário cadastrado com sucesso.",
          life: 2500,
        });

        setTimeout(() => {
          navigate("/login");
        }, 800);
      } else {
        toast.current?.show({
          severity: "error",
          summary: "Erro",
          detail: response.message || "Falha ao cadastrar usuário.",
          life: 3000,
        });
      }
    } catch {
      toast.current?.show({
        severity: "error",
        summary: "Erro",
        detail: "Falha ao cadastrar usuário.",
        life: 3000,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main
      className="flex justify-content-center align-items-center min-h-screen p-4"
      style={{
        background:
          "linear-gradient(135deg, var(--trinity-navy) 0%, #102A4C 45%, var(--trinity-blue) 100%)",
      }}
    >
      <Toast ref={toast} />

      <Card
        className="w-full sm:w-27rem shadow-5"
        style={{
          borderRadius: "18px",
          overflow: "hidden",
        }}
      >
        <div className="text-center mb-4">
          <img
            src="/logo-trinity.png"
            alt="Trinity Games"
            style={{
              height: "110px",
              width: "auto",
              objectFit: "contain",
              marginBottom: "0.5rem",
            }}
          />

          <h1
            className="m-0"
            style={{
              color: "var(--trinity-navy)",
              fontSize: "1.8rem",
            }}
          >
            Criar Conta
          </h1>

          <p className="m-0 mt-2" style={{ color: "var(--trinity-dark-gray)" }}>
            Cadastre-se para comprar jogos de cartas e tabuleiro.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-column gap-3">
          <div>
            <label htmlFor="displayName" className="block mb-2 font-semibold">
              Nome de exibição
            </label>

            <Controller
              name="displayName"
              control={control}
              rules={{ required: "Informe seu nome" }}
              render={({ field }) => (
                <InputText
                  id="displayName"
                  {...field}
                  className={errors.displayName ? "p-invalid w-full" : "w-full"}
                  placeholder="Ex: Fabricio"
                />
              )}
            />

            {errors.displayName && (
              <small className="p-error">{errors.displayName.message}</small>
            )}
          </div>

          <div>
            <label htmlFor="username" className="block mb-2 font-semibold">
              Usuário
            </label>

            <Controller
              name="username"
              control={control}
              rules={{ required: "Informe o usuário" }}
              render={({ field }) => (
                <InputText
                  id="username"
                  {...field}
                  className={errors.username ? "p-invalid w-full" : "w-full"}
                  placeholder="Ex: fabricio"
                />
              )}
            />

            {errors.username && (
              <small className="p-error">{errors.username.message}</small>
            )}
          </div>

          <div>
            <label htmlFor="password" className="block mb-2 font-semibold">
              Senha
            </label>

            <Controller
              name="password"
              control={control}
              rules={{
                required: "Informe a senha",
                minLength: {
                  value: 6,
                  message: "A senha deve ter no mínimo 6 caracteres",
                },
              }}
              render={({ field }) => (
                <Password
                  id="password"
                  {...field}
                  toggleMask
                  feedback={false}
                  className={errors.password ? "p-invalid w-full" : "w-full"}
                  inputClassName="w-full"
                />
              )}
            />

            {errors.password && (
              <small className="p-error">{errors.password.message}</small>
            )}
          </div>

          <Button
            type="submit"
            label="Cadastrar"
            icon="pi pi-user-plus"
            loading={loading || isSubmitting}
            disabled={loading || isSubmitting}
            className="w-full mt-2"
          />

          <div className="text-center mt-3">
            <small>
              Já tem uma conta?{" "}
              <Link
                to="/login"
                style={{
                  color: "var(--trinity-blue)",
                  fontWeight: "bold",
                  textDecoration: "none",
                }}
              >
                Fazer login
              </Link>
            </small>
          </div>
        </form>
      </Card>
    </main>
  );
};

export { RegisterPage };
export default RegisterPage;