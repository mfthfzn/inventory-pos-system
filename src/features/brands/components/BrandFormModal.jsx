import InputModal from "../../../components/common/InputModal.jsx";

// Dipakai untuk tambah (tanpa `brand`) dan edit (dengan `brand`).
export default function BrandFormModal({ brand, onSave, onClose }) {
  return (
    <InputModal
      title={brand ? "Edit Brand" : "Tambah Brand Baru"}
      label="Nama Brand"
      submitLabel="Simpan Brand"
      inputProps={{
        type: "text",
        defaultValue: brand?.name,
        maxLength: 50,
        pattern: ".*\\S.*", // menolak nama yang hanya berisi spasi
        title: "Nama brand tidak boleh hanya spasi",
        placeholder: "Contoh: Nevada, Cole, dll",
      }}
      onSave={(name) => onSave(name.trim())}
      onClose={onClose}
    />
  );
}
