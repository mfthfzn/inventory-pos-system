import Profile from "../../features/profile/components/Profile.jsx";
import { usePageTitle } from "../../hooks/usePageTitle.js";
import { DASHBOARD_TITLE } from "../../utils/constants.js";

export default function CashierProfilePage() {
  usePageTitle(DASHBOARD_TITLE);

  return <Profile canChangePassword />;
}
