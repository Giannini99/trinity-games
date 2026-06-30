import { useEffect, useRef, useState } from "react";
import { Controller, useForm } from "react-hook-form";

import { InputText } from "primereact/inputtext";
import { Password } from "primereact/password";
import { Button } from "primereact/button";
import { Card } from "primereact/card";
import { Toast } from "primereact/toast";

import { Link, useNavigate } from "react-router-dom";

import type { AuthenticationResponse, IUserLogin } from "@/commons/types";
import { useAuth } from "@/context/hooks/use-auth";
import AuthService from "@/services/auth-service";

const LoginPage = () => {
    const {
        control,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<IUserLogin>({
        defaultValues: {
            username: "",
            password: "",
        },
    });

    const [loading, setLoading] = useState(false);
    const toast = useRef<Toast>(null);
    const navigate = useNavigate();

    const { login } = AuthService;
    const { handleLogin, authenticated } = useAuth();

    useEffect(() => {
        if (authenticated) {
            navigate("/", { replace: true });
        }
    }, [authenticated, navigate]);

    const onSubmit = async (data: IUserLogin) => {
        setLoading(true);

        try {
            const response = await login(data);

            if (response.status === 200 && response.data) {
                const authenticationResponse =
                    response.data as AuthenticationResponse | string;

                handleLogin(authenticationResponse, data.username);

                toast.current?.show({
                    severity: "success",
                    summary: "Sucesso",
                    detail: "Login realizado com sucesso.",
                    life: 2500,
                });

                setTimeout(() => {
                    navigate("/");
                }, 800);
            } else {
                toast.current?.show({
                    severity: "error",
                    summary: "Erro",
                    detail: response.message || "Usuário ou senha inválidos.",
                    life: 3000,
                });
            }
        } catch {
            toast.current?.show({
                severity: "error",
                summary: "Erro",
                detail: "Falha ao realizar login.",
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
                        Bem-vindo
                    </h1>

                    <p className="m-0 mt-2" style={{ color: "var(--trinity-dark-gray)" }}>
                        Acesse sua conta para continuar comprando na Trinity.
                    </p>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="flex flex-column gap-3">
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
                                    placeholder="Ex: teste1"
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
                            rules={{ required: "Informe a senha" }}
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
                        label="Entrar"
                        icon="pi pi-sign-in"
                        loading={loading || isSubmitting}
                        disabled={loading || isSubmitting}
                        className="w-full mt-2"
                    />

                    <div className="text-center mt-3">
                        <small>
                            Não tem conta?{" "}
                            <Link
                                to="/register"
                                style={{
                                    color: "var(--trinity-blue)",
                                    fontWeight: "bold",
                                    textDecoration: "none",
                                }}
                            >
                                Criar conta
                            </Link>
                        </small>
                    </div>
                </form>
            </Card>
        </main>
    );
};

export { LoginPage };
export default LoginPage;