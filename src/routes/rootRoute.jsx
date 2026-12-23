import { createRootRouteWithContext, Outlet } from "@tanstack/react-router";

import NotFoundPage from "../pages/public/NotFoundPage.jsx";

export const rootRoute = createRootRouteWithContext()({
  component: Outlet,
  notFoundComponent: NotFoundPage,
});
