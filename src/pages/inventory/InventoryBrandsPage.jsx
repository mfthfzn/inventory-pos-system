import BrandList from "../../features/brands/components/BrandList.jsx";
import { usePageTitle } from "../../hooks/usePageTitle.js";

export default function InventoryBrandsPage() {
  usePageTitle("Daftar Brand - Website Manajemen Inventaris Matahari Store");

  return <BrandList />;
}
