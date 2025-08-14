import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { fetchProducts } from "../api/productsApi";
import Filters from "../components/Filters";
import ProductCard from "../components/ProductCard";

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [all, setAll] = useState([]);
  const [error, setError] = useState("");
  const [filters, setFilters] = useState({ brand: null, category: null, priceMax: null });

  const [params, setParams] = useSearchParams();
  const q = (params.get("q") || "").toLowerCase();

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const data = await fetchProducts(100, 0);
        setAll(data);
      } catch (e) {
        setError(e.message || "Failed to load");
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  const onClear = () => {
    setFilters({ brand: null, category: null, priceMax: null });
    if (q) setParams({});
  };

  const visible = useMemo(() => {
    return all.filter(p => {
      const passBrand = !filters.brand || p.brand === filters.brand;
      const passCat = !filters.category || p.category === filters.category;
      const passPrice = !filters.priceMax || p.price <= filters.priceMax;
      const passQ =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return passBrand && passCat && passPrice && passQ;
    });
  }, [all, filters, q]);

  return (
    <main className="max-w-7xl mx-auto px-4 py-6 grid gap-6 md:grid-cols-4">
      <div className="md:col-span-1">
        <Filters
          products={all}
          filters={filters}
          setFilters={setFilters}
          onClear={onClear}
        />
      </div>

      <div className="md:col-span-3">
        {/* Header / counts */}
        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-xl font-bold">
            Shoes <span className="text-gray-500 font-normal">({visible.length})</span>
          </h2>
          <button
            onClick={onClear}
            className="text-sm text-blue-600 hover:underline"
            title="Show all products"
          >
            Show all
          </button>
        </div>

        {loading && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 9 }).map((_, i) => (
              <div key={i} className="h-72 bg-white rounded-2xl border animate-pulse" />
            ))}
          </div>
        )}

        {error && (
          <div className="p-6 bg-red-50 border border-red-200 rounded-xl text-red-700">
            {error}
          </div>
        )}

        {!loading && !error && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {visible.map(p => <ProductCard key={p.id} product={p} />)}
          </div>
        )}
      </div>
    </main>
  );
}
