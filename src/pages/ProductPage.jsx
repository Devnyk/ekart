import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { fetchProductById } from "../api/productsApi";
import ProductGallery from "../components/ProductGallery";
import ProductInfo from "../components/ProductInfo";

export default function ProductPage() {
  const { id } = useParams();
  const [loading, setLoading] = useState(true);
  const [product, setProduct] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      try {
        setLoading(true);
        const p = await fetchProductById(id);
        setProduct(p);
      } catch (e) {
        setError(e.message || "Failed to load product");
      } finally {
        setLoading(false);
      }
    })();
  }, [id]);

  if (loading) {
    return <div className="max-w-7xl mx-auto px-4 py-10">Loading product…</div>;
  }
  if (error || !product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-10">
        <p className="text-red-600">{error || "Product not found"}</p>
        <Link to="/" className="text-blue-600 underline">Back to Home</Link>
      </div>
    );
  }

  return (
    <main className="max-w-7xl mx-auto px-4 py-6 grid gap-8 md:grid-cols-2">
      <ProductGallery images={product.images} />
      <ProductInfo product={product} />
    </main>
  );
}
