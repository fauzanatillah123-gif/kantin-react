import { useState } from "react";
import MenuList from "./components/MenuList";

const MENU_AWAL = [
  { id: 1, nama: "Nasi Ayam", harga: 18000, kategori: "Makanan" },
  { id: 2, nama: "Mi Goreng", harga: 15000, kategori: "Makanan" },
  { id: 3, nama: "Gado-gado", harga: 14000, kategori: "Makanan" },
  { id: 4, nama: "Es Teh", harga: 5000, kategori: "Minuman" },
];

export default function App() {
  const [kategoriAktif, setKategoriAktif] = useState("Semua");
  const [keranjang, setKeranjang] = useState([]);

  const menuTersaring =
    kategoriAktif === "Semua"
      ? MENU_AWAL
      : MENU_AWAL.filter((item) => item.kategori === kategoriAktif);

  function handleTambah(item) {
    setKeranjang((prev) => [...prev, item]);
  }

  return (
    <main>
      <h1>KantinKu — Menu Hari Ini</h1>
      <div>
        <button type="button" onClick={() => setKategoriAktif("Semua")}>
          Semua
        </button>
        <button type="button" onClick={() => setKategoriAktif("Makanan")}>
          Makanan
        </button>
        <button type="button" onClick={() => setKategoriAktif("Minuman")}>
          Minuman
        </button>
      </div>
      <MenuList daftarMenu={menuTersaring} onTambah={handleTambah} />
      <p>Item terpilih: {keranjang.length}</p>
    </main>
  );
}
