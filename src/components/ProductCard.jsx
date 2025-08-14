import { Link } from "react-router-dom";
import { toINR } from "../utils/money";

export default function ProductCard({ product }) {
  const img = product.thumbnail || product.images?.[0] || "";
  return (
    <Link
      to={`/product/${product.id}`}
      className="group bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition overflow-hidden flex flex-col"
    >
      <div className="aspect-square bg-gray-100">
        <img
          src={img}
          alt={product.title}
          className="w-full h-full object-contain p-4 group-hover:scale-[1.02] transition"
          loading="lazy"
        />
      </div>
      <div className="p-4 flex-1 flex flex-col">
        <h3 className="font-semibold line-clamp-1">{product.title}</h3>
        <p className="text-sm text-gray-500 line-clamp-1">{product.brand}</p>
        <div className="mt-2 font-bold text-blue-700">{toINR(product.price)}</div>
        <div className="mt-auto pt-2 text-xs text-gray-500">Category: {product.category}</div>
      </div>
    </Link>
  );
}
