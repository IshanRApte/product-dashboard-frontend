export default function SearchBar({ onSearch }) {
  return (
    <input
      type="text"
      placeholder="Search product..."
      onChange={(e) => onSearch(e.target.value)}
      className="input"
    />
  );
}
