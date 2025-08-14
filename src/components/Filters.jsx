import { useEffect, useMemo, useState } from "react";

export default function Filters({ products, filters, setFilters, onClear }) {
  // Build dynamic options from API data
  const brands = useMemo(() => Array.from(new Set(products.map(p => p.brand))).sort(), [products]);
  const categories = useMemo(() => Array.from(new Set(products.map(p => p.category))).sort(), [products]);
  const [minPrice, maxPrice] = useMemo(() => {
    if (!products.length) return [0, 0];
    const mins = Math.min(...products.map(p => p.price));
    const maxs = Math.max(...products.map(p => p.price));
    return [Math.floor(mins), Math.ceil(maxs)];
  }, [products]);

  // Local slider state (so the thumb moves instantly)
  const [price, setPrice] = useState(filters.priceMax ?? maxPrice);

  useEffect(() => { setPrice(filters.priceMax ?? maxPrice); }, [filters.priceMax, maxPrice]);

  return (
    <aside className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 h-fit">
      <div className="flex items-center justify-between">
        <h3 className="font-bold text-lg">Filters</h3>
        <button
          onClick={onClear}
          className="text-sm text-blue-600 hover:underline"
          title="Show all products"
        >
          Clear all
        </button>
      </div>

      {/* Brand */}
      <div className="mt-4">
        <h4 className="font-semibold mb-2">Brand</h4>
        <select
          className="w-full border rounded-lg px-3 py-2"
          value={filters.brand || ""}
          onChange={(e) => setFilters(f => ({ ...f, brand: e.target.value || null }))}
        >
          <option value="">All brands</option>
          {brands.map(b => <option key={b} value={b}>{b}</option>)}
        </select>
      </div>

      {/* Category */}
      <div className="mt-4">
        <h4 className="font-semibold mb-2">Category</h4>
        <select
          className="w-full border rounded-lg px-3 py-2"
          value={filters.category || ""}
          onChange={(e) => setFilters(f => ({ ...f, category: e.target.value || null }))}
        >
          <option value="">All categories</option>
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      {/* Price */}
      <div className="mt-4">
        <h4 className="font-semibold mb-2">Price (≤ {price})</h4>
        <input
          type="range"
          min={minPrice}
          max={maxPrice}
          value={price}
          onChange={(e) => setPrice(Number(e.target.value))}
          onMouseUp={() => setFilters(f => ({ ...f, priceMax: price }))}
          onTouchEnd={() => setFilters(f => ({ ...f, priceMax: price }))}
          className="w-full"
        />
        <div className="text-sm text-gray-600 mt-1">
          Range: {minPrice} - {maxPrice}
        </div>
      </div>
    </aside>
  );
}
