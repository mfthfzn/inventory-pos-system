import { useState } from "react";

import { initialBrands } from "../mocks/brands.js";

export function useBrands() {
  const [brands, setBrands] = useState(initialBrands);

  function addBrand(name) {
    const newId = Math.max(0, ...brands.map((brand) => brand.id)) + 1;
    setBrands([...brands, { id: newId, name }]);
  }

  function updateBrand(id, name) {
    setBrands(brands.map((brand) => (brand.id === id ? { ...brand, name } : brand)));
  }

  function deleteBrand(id) {
    setBrands(brands.filter((brand) => brand.id !== id));
  }

  return { brands, addBrand, updateBrand, deleteBrand };
}
