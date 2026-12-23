import Cart from "../../features/cart/components/Cart.jsx";
import { usePageTitle } from "../../hooks/usePageTitle.js";
import { DASHBOARD_TITLE } from "../../utils/constants.js";

export default function CashierCartPage() {
  usePageTitle(DASHBOARD_TITLE);

  return <Cart />;
}
