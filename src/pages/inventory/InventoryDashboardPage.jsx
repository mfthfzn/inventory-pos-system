import WelcomeHero from "../../components/common/WelcomeHero.jsx";
import { usePageTitle } from "../../hooks/usePageTitle.js";
import { DASHBOARD_TITLE } from "../../utils/constants.js";

export default function InventoryDashboardPage() {
  usePageTitle(DASHBOARD_TITLE);

  return <WelcomeHero />;
}
