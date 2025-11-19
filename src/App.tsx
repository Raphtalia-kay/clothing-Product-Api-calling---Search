import "./App.css";
import { useEffect, useState, useRef } from "react";
import SearchBar from "./components/SearchBar";
import ProductList from "./components/ProductList";
import useDebounce from "./hooks/useDebounce";
import { searchProducts } from "./api/api";
import type { Product } from "./types/Product";

function App() {
  const [query, setQuery] = useState("");
  const debouncedQuery = useDebounce(query, 400);

  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const controllerRef = useRef<AbortController | null>(null);
 useEffect(() => {
  // If search is empty → load all products
  if (!debouncedQuery.trim()) {
    controllerRef.current?.abort();
    const controller = new AbortController();
    controllerRef.current = controller;

    setLoading(true);
    setError(null);

    searchProducts("", controller.signal)  // ← empty query = fetch all
      .then((res) => {
        setProducts(res.products ?? []);
      })
      .catch((err) => {
        if (err.name === "AbortError") return;
        setError(err.message ?? "Unknown error");
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }

  // ---- Normal search flow below ----
  controllerRef.current?.abort();
  const controller = new AbortController();
  controllerRef.current = controller;

  setLoading(true);
  setError(null);

  searchProducts(debouncedQuery, controller.signal)
    .then((res) => {
      setProducts(res.products ?? []);
    })
    .catch((err) => {
      if (err.name === "AbortError") return;
      setError(err.message ?? "Unknown error");
    })
    .finally(() => setLoading(false));

  return () => controller.abort();
}, [debouncedQuery]);

  return (
    <>
      <div className="min-h-screen py-10 px-4">
        <header className="max-w-4xl mx-auto text-center mb-8">
          <h1 className="text-2xl font-bold mb-2">Clothing Search</h1>
          <p className="text-sm text-gray-600">
            Search clothing & products
          </p>
        </header>

        <main className="max-w-4xl mx-auto space-y-6">
          <SearchBar
            value={query}
            onChange={setQuery}
            placeholder="Search for shirts, jackets, sneakers..."
          />

          {error && <div className="text-red-600 text-center">{error}</div>}

          <ProductList products={products} loading={loading} />
        </main>
      </div>
    </>
  );
}

export default App;
