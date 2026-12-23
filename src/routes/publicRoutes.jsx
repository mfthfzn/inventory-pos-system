import { createRoute } from "@tanstack/react-router";

import ForgotPasswordPage from "../pages/public/ForgotPasswordPage.jsx";
import HomePage from "../pages/public/HomePage.jsx";
import LoginPage from "../pages/public/LoginPage.jsx";
import ResetPasswordPage from "../pages/public/ResetPasswordPage.jsx";
import { requireGuest } from "./guards.js";
import { rootRoute } from "./rootRoute.jsx";

const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
});

const loginRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/login",
  beforeLoad: requireGuest,
  component: LoginPage,
});

const forgotPasswordRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/forgot-password",
  component: ForgotPasswordPage,
});

const resetPasswordRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/reset-password",
  validateSearch: (search) =>
    search.token === undefined ? {} : { token: String(search.token) },
  component: ResetPasswordPage,
});

export const publicRoutes = [
  homeRoute,
  loginRoute,
  forgotPasswordRoute,
  resetPasswordRoute,
];
