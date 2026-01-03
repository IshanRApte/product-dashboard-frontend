export default function Pagination({
  totalItems,
  itemsPerPage,
  currentPage,
  setCurrentPage
}) {
  const pages = Math.ceil(totalItems / itemsPerPage);

  return (
    <div className="pagination">
      {Array.from({ length: pages }, (_, i) => i + 1).map((n) => (
        <button
          key={n}
          className={currentPage === n ? "active" : ""}
          onClick={() => setCurrentPage(n)}
        >
          {n}
        </button>
      ))}
    </div>
  );
}
