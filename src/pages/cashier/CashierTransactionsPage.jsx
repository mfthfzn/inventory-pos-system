import TransactionList from "../../features/transactions/components/TransactionList.jsx";
import { usePageTitle } from "../../hooks/usePageTitle.js";
import { DASHBOARD_TITLE } from "../../utils/constants.js";

export default function CashierTransactionsPage() {
  usePageTitle(DASHBOARD_TITLE);

  return <TransactionList />;
}
