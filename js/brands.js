const modal = document.getElementById("modalTambahBrand");
const btnTambah = document.getElementById("btnTambahBrand");
const btnClose = document.getElementById("btnCloseModal");
const btnCancel = document.getElementById("btnCancelModal");
const formBrand = document.getElementById("formTambahBrand");

const brandContainer = document.getElementById("brandContainer");
const emptyData = document.getElementById("emptyData");

document.addEventListener("DOMContentLoaded", function () {
  let brands = [
    { id: 1, name: "Nevada" },
    { id: 2, name: "Cole" },
    { id: 3, name: "St. Yves" },
    { id: 4, name: "Detail" },
  ];

  function renderBrands() {
    brandContainer.innerHTML = "";

    if (brands.length === 0) {
      emptyData.style.display = "flex";
      brandContainer.style.display = "none";
    } else {
      emptyData.style.display = "none";
      brandContainer.style.display = "grid";

      // Looping data dan buat HTML template untuk setiap brand
      brands.forEach((brand) => {
        const card = document.createElement("div");
        card.className = "brand-card";
        card.innerHTML = `
              <div class="brand-info">
                <span class="brand-id">ID: #${brand.id}</span>
                <span class="brand-name">${brand.name}</span>
              </div>
              <div class="brand-actions">
                <button class="btn-icon btn-edit" title="Edit Brand" onclick="editBrand(${brand.id})">
                  <i class="fa-solid fa-pen-to-square"></i>
                </button>
                <button class="btn-icon btn-delete" title="Hapus Brand" onclick="deleteBrand(${brand.id})">
                  <i class="fa-solid fa-trash"></i>
                </button>
              </div>
            `;
        brandContainer.appendChild(card);
      });
    }
  }

  renderBrands();

  // --- LOGIC MODAL POP-UP ---
  btnTambah.addEventListener("click", () => {
    modal.style.display = "flex";
  });

  const closeModal = () => {
    modal.style.display = "none";
    formBrand.reset();
  };

  btnClose.addEventListener("click", closeModal);
  btnCancel.addEventListener("click", closeModal);

  window.addEventListener("click", (event) => {
    if (event.target === modal) closeModal();
  });

  // --- SUBMIT FORM ---
  formBrand.addEventListener("submit", (e) => {
    e.preventDefault();
    const brandName = document.getElementById("brandName").value;

    // Simulasi tambah data (Nanti diganti dengan fetch POST API)
    const newId = brands.length > 0 ? brands[brands.length - 1].id + 1 : 1;
    brands.push({ id: newId, name: brandName });

    // Render ulang tampilan agar brand baru muncul
    renderBrands();
    closeModal();

    alert("Brand " + brandName + " berhasil ditambahkan!");
  });

  // Assign global functions agar onclick pada HTML string berfungsi
  window.editBrand = function (id) {
    const brand = brands.find((b) => b.id === id);
    alert("Fungsi Edit untuk: " + brand.name + " (Buka pop-up edit di sini)");
  };

  window.deleteBrand = function (id) {
    const confirmDelete = confirm(
      "Apakah Anda yakin ingin menghapus brand ini?",
    );
    if (confirmDelete) {
      // Filter data (Hapus data dari array dummy)
      brands = brands.filter((b) => b.id !== id);
      renderBrands(); // Render ulang tampilan
    }
  };
});
