import { createRoute, redirect } from "@tanstack/react-router";

import DashboardLayout from "../components/layout/DashboardLayout.jsx";
import CashierCartPage from "../pages/cashier/CashierCartPage.jsx";
import CashierDashboardPage from "../pages/cashier/CashierDashboardPage.jsx";
import CashierProfilePage from "../pages/cashier/CashierProfilePage.jsx";
import CashierProductsPage from "../pages/cashier/CashierProductsPage.jsx";
import CashierTransactionsPage from "../pages/cashier/CashierTransactionsPage.jsx";
import { requireRole } from "./guards.js";
import { rootRoute } from "./rootRoute.jsx";

const cashierRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/cashier",
  component: DashboardLayout,
  beforeLoad: requireRole("CASHIER"),
});

const indexRoute = createRoute({
  getParentRoute: () => cashierRoute,
  path: "/",
  beforeLoad: () => {
    throw redirect({ to: "/cashier/dashboard" });
  },
});

const dashboardRoute = createRoute({
  getParentRoute: () => cashierRoute,
  path: "/dashboard",
  component: CashierDashboardPage,
});

const productsRoute = createRoute({
  getParentRoute: () => cashierRoute,
  path: "/products",
  component: CashierProductsPage,
});

const cartRoute = createRoute({
  getParentRoute: () => cashierRoute,
  path: "/cart",
  component: CashierCartPage,
});

const transactionsRoute = createRoute({
  getParentRoute: () => cashierRoute,
  path: "/transactions",
  component: CashierTransactionsPage,
});

const profileRoute = createRoute({
  getParentRoute: () => cashierRoute,
  path: "/profile",
  component: CashierProfilePage,
});

export const cashierRoutes = cashierRoute.addChildren([
  indexRoute,
  dashboardRoute,
  productsRoute,
  cartRoute,
  transactionsRoute,
  profileRoute,
]);
