import { useState } from "react";
import { Star } from "lucide-react";
import { toINR } from "../utils/money";

export default function ProductInfo({ product }) {
  const [size, setSize] = useState(product.sizes[2]);
  const [color, setColor] = useState(product.colors[0]);
  const [qty, setQty] = useState(1);

  const ratingFill = (i) => (i < Math.round(product.rating) ? "#f59e0b" : "none");

  return (
    <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 sticky top-24">
      <h1 className="text-2xl font-bold">{product.title}</h1>
      <p className="text-gray-500">{product.brand}</p>

      <div className="flex items-center gap-1 mt-2">
        {[0,1,2,3,4].map(i => (
          <Star key={i} className="w-4 h-4" fill={ratingFill(i)} stroke="#f59e0b" />
        ))}
        <span className="text-sm text-gray-600 ml-1">{product.rating} • In stock: {product.stock}</span>
      </div>

      <div className="mt-3 text-3xl font-extrabold text-blue-700">{toINR(product.price)}</div>

      {/* Sizes */}
      <div className="mt-5">
        <h3 className="font-semibold">Size</h3>
        <div className="flex flex-wrap gap-2 mt-2">
          {product.sizes.map(s => (
            <button
              key={s}
              onClick={() => setSize(s)}
              className={`px-3 py-2 rounded-xl border ${size === s ? "border-blue-600 bg-blue-50" : "border-gray-200"}`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Colors */}
      <div className="mt-5">
        <h3 className="font-semibold">Color</h3>
        <div className="flex gap-2 mt-2">
          {product.colors.map(c => (
            <button
              key={c}
              onClick={() => setColor(c)}
              style={{ backgroundColor: c }}
              className={`h-8 w-8 rounded-full border ${color === c ? "border-blue-600 ring-2 ring-blue-200" : "border-gray-300"}`}
              title={c}
            />
          ))}
        </div>
      </div>

      {/* Quantity */}
      <div className="mt-5 flex items-center gap-3">
        <button onClick={() => setQty(q => Math.max(1, q - 1))} className="px-3 py-1 border rounded-lg">-</button>
        <span className="min-w-6 text-center">{qty}</span>
        <button onClick={() => setQty(q => q + 1)} className="px-3 py-1 border rounded-lg">+</button>
      </div>

      <button className="mt-6 w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-semibold">
        Add to Cart
      </button>

      <div className="mt-6">
        <h3 className="font-semibold text-lg">Description</h3>
        <p className="text-gray-700 mt-2">{product.description}</p>
      </div>
    </div>
  );
}
