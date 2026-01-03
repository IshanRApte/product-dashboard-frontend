import { useEffect, useMemo, useState } from "react";
import debounce from "lodash.debounce";
import { initialProducts } from "./data/initialProducts";

import ProductTable from "./components/ProductTable";
import ProductCard from "./components/ProductCard";
import ProductForm from "./components/ProductForm";
import Pagination from "./components/Pagination";
import SearchBar from "./components/SearchBar";
import ViewToggle from "./components/ViewToggle";

const ITEMS_PER_PAGE = 5;

export default function App() {
  const [products, setProducts] = useState(initialProducts);
  const [view, setView] = useState("list");
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [editingProduct, setEditingProduct] = useState(null);

  const debouncedSearch = useMemo(
    () => debounce((value) => setSearch(value), 500),
    []
  );

  useEffect(() => {
    return () => debouncedSearch.cancel();
  }, []);

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  const start = (currentPage - 1) * ITEMS_PER_PAGE;
  const paginatedProducts = filteredProducts.slice(
    start,
    start + ITEMS_PER_PAGE
  );

  const addOrUpdateProduct = (product) => {
    if (product.id) {
      setProducts((prev) =>
        prev.map((p) => (p.id === product.id ? product : p))
      );
    } else {
      setProducts((prev) => [
        ...prev,
        { ...product, id: Date.now() }
      ]);
    }
    setEditingProduct(null);
  };

  return (
    <div className="container">
      <h1>Product Dashboard</h1>

      <SearchBar onSearch={debouncedSearch} />
      <ViewToggle view={view} setView={setView} />

      <ProductForm
        onSubmit={addOrUpdateProduct}
        editingProduct={editingProduct}
      />

      {view === "list" ? (
        <ProductTable
          products={paginatedProducts}
          onEdit={setEditingProduct}
        />
      ) : (
        <ProductCard
          products={paginatedProducts}
          onEdit={setEditingProduct}
        />
      )}

      <Pagination
        totalItems={filteredProducts.length}
        itemsPerPage={ITEMS_PER_PAGE}
        currentPage={currentPage}
        setCurrentPage={setCurrentPage}
      />
    </div>
  );
}
