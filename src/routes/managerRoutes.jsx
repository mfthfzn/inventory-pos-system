import { createRoute, redirect } from "@tanstack/react-router";

import DashboardLayout from "../components/layout/DashboardLayout.jsx";
import ManagerDashboardPage from "../pages/manager/ManagerDashboardPage.jsx";
import ManagerProfilePage from "../pages/manager/ManagerProfilePage.jsx";
import { requireRole } from "./guards.js";
import { rootRoute } from "./rootRoute.jsx";

const managerRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/manager",
  component: DashboardLayout,
  beforeLoad: requireRole("MANAGER"),
});

const indexRoute = createRoute({
  getParentRoute: () => managerRoute,
  path: "/",
  beforeLoad: () => {
    throw redirect({ to: "/manager/dashboard" });
  },
});

const dashboardRoute = createRoute({
  getParentRoute: () => managerRoute,
  path: "/dashboard",
  component: ManagerDashboardPage,
});

const profileRoute = createRoute({
  getParentRoute: () => managerRoute,
  path: "/profile",
  component: ManagerProfilePage,
});

export const managerRoutes = managerRoute.addChildren([indexRoute, dashboardRoute, profileRoute]);
