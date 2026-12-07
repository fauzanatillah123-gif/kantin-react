import MenuCard from "./MenuCard";

export default function MenuList({ daftarMenu, onTambah }) {
  return (
    <ul>
      {daftarMenu.map((item) => (
        <MenuCard key={item.id} item={item} onTambah={onTambah} />
      ))}
    </ul>
  );
}
