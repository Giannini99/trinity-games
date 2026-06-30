import { Route, Routes } from "react-router-dom";

import { Layout } from "@/components/layout";
import { RequireAuth } from "@/components/require-auth";

import { HomePage } from "@/pages/home";
import { LoginPage } from "@/pages/login";
import { RegisterPage } from "@/pages/register";

import { ProductListPage } from "@/pages/product-list";
import { ProductFormPage } from "@/pages/product-form";

import { CategoryListPage } from "@/pages/category-list";
import { CategoryFormPage } from "@/pages/category-form";

import { CartPage } from "@/pages/cart";

import { AddressListPage } from "@/pages/address-list";

import { OrderListPage } from "@/pages/order-list";

import { RequireAdmin } from "@/routes/require-admin";
import { RequireCustomer } from "@/routes/require-customer";

import { RequireGuest } from "@/routes/require-guest";

import { NotFound } from "@/pages/not-found";

export function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<Layout />}>
                <Route path="login" element={<LoginPage />} />
                <Route path="register" element={<RegisterPage />} />

                <Route element={<RequireGuest />}>
                    <Route path="login" element={<LoginPage />} />
                    <Route path="register" element={<RegisterPage />} />
                </Route>

                <Route element={<RequireAuth />}>
                    <Route index element={<HomePage />} />
                    <Route path="home" element={<HomePage />} />

                    <Route path="produtos" element={<ProductListPage />} />

                    <Route element={<RequireCustomer />}>
                        <Route path="carrinho" element={<CartPage />} />
                        <Route path="enderecos" element={<AddressListPage />} />
                        <Route path="pedidos" element={<OrderListPage />} />
                    </Route>

                    <Route element={<RequireAdmin />}>
                        <Route path="produtos/novo" element={<ProductFormPage />} />
                        <Route path="produtos/:id" element={<ProductFormPage />} />

                        <Route path="categorias" element={<CategoryListPage />} />
                        <Route path="categorias/nova" element={<CategoryFormPage />} />
                        <Route path="categorias/:id" element={<CategoryFormPage />} />
                    </Route>
                </Route>

                <Route path="*" element={<NotFound />} />
            </Route>
        </Routes>
    );
}