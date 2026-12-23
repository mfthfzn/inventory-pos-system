import { createRoute, redirect } from "@tanstack/react-router";

import DashboardLayout from "../components/layout/DashboardLayout.jsx";
import InventoryBrandsPage from "../pages/inventory/InventoryBrandsPage.jsx";
import InventoryDashboardPage from "../pages/inventory/InventoryDashboardPage.jsx";
import InventoryProfilePage from "../pages/inventory/InventoryProfilePage.jsx";
import InventoryProductsPage from "../pages/inventory/InventoryProductsPage.jsx";
import { requireRole } from "./guards.js";
import { rootRoute } from "./rootRoute.jsx";

const inventoryRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/inventory",
  component: DashboardLayout,
  beforeLoad: requireRole("INVENTORY_STAFF"),
});

const indexRoute = createRoute({
  getParentRoute: () => inventoryRoute,
  path: "/",
  beforeLoad: () => {
    throw redirect({ to: "/inventory/dashboard" });
  },
});

const dashboardRoute = createRoute({
  getParentRoute: () => inventoryRoute,
  path: "/dashboard",
  component: InventoryDashboardPage,
});

const productsRoute = createRoute({
  getParentRoute: () => inventoryRoute,
  path: "/products",
  component: InventoryProductsPage,
});

const brandsRoute = createRoute({
  getParentRoute: () => inventoryRoute,
  path: "/brands",
  component: InventoryBrandsPage,
});

const profileRoute = createRoute({
  getParentRoute: () => inventoryRoute,
  path: "/profile",
  component: InventoryProfilePage,
});

export const inventoryRoutes = inventoryRoute.addChildren([
  indexRoute,
  dashboardRoute,
  productsRoute,
  brandsRoute,
  profileRoute,
]);
