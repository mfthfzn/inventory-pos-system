import {
  createRouter,
  parseSearchWith,
  stringifySearchWith,
} from "@tanstack/react-router";

import { cashierRoutes } from "./cashierRoutes.jsx";
import { inventoryRoutes } from "./inventoryRoutes.jsx";
import { managerRoutes } from "./managerRoutes.jsx";
import { publicRoutes } from "./publicRoutes.jsx";
import { rootRoute } from "./rootRoute.jsx";

const routeTree = rootRoute.addChildren([
  ...publicRoutes,
  cashierRoutes,
  inventoryRoutes,
  managerRoutes,
]);

export const router = createRouter({
  routeTree,
  // Bawaan router membaca query sebagai JSON, sehingga token "1e5" menjadi
  // angka 100000. Di sini nilainya dibiarkan apa adanya.
  parseSearch: parseSearchWith((value) => value),
  stringifySearch: stringifySearchWith(String),
});
