const BASE = "https://dummyjson.com";

/**
 * Normalize DummyJSON product to our UI shape
 */
function normalize(p) {
  return {
    id: p.id,
    title: p.title,
    brand: p.brand || "Generic",
    category: p.category || "general",
    price: p.price,               // number
    rating: p.rating ?? 4.2,      // 0-5
    stock: p.stock ?? 0,
    description: p.description || "",
    images: Array.isArray(p.images) && p.images.length ? p.images : [p.thumbnail],
    thumbnail: p.thumbnail || (p.images?.[0] ?? ""),
    // demo fields
    sizes: ["6","7","8","9","10","11"],
    colors: ["#111827","#e5e7eb","#ef4444"], // black, gray, red
  };
}

export async function fetchProducts(limit = 60, skip = 0) {
  const res = await fetch(`${BASE}/products?limit=${limit}&skip=${skip}`);
  if (!res.ok) throw new Error("Failed to fetch products");
  const data = await res.json();
  return data.products.map(normalize);
}

export async function fetchProductById(id) {
  const res = await fetch(`${BASE}/products/${id}`);
  if (!res.ok) throw new Error("Failed to fetch product");
  const p = await res.json();
  return normalize(p);
}
