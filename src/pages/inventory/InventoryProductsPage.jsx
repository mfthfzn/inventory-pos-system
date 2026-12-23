import ProductList from "../../features/products/components/ProductList.jsx";
import { usePageTitle } from "../../hooks/usePageTitle.js";
import { DASHBOARD_TITLE } from "../../utils/constants.js";

export default function InventoryProductsPage() {
  usePageTitle(DASHBOARD_TITLE);

  return <ProductList />;
}
