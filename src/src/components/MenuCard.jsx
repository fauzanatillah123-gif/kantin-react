export default function MenuCard({ item, onTambah }) {
  return (
    <li>
      <span>
        {item.nama} — Rp{item.harga}
      </span>
      <button type="button" onClick={() => onTambah(item)}>
        Tambah
      </button>
    </li>
  );
}
