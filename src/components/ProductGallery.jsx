import { useState } from "react";

export default function ProductGallery({ images = [] }) {
  const safe = images.length ? images : [""];
  const [main, setMain] = useState(safe[0]);

  return (
    <div>
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="aspect-[4/3] bg-gray-50">
          <img src={main} alt="Product" className="w-full h-full object-contain p-4" />
        </div>
      </div>
      <div className="mt-3 flex gap-2 overflow-x-auto scrollbar-thin">
        {safe.map((img, i) => (
          <button
            key={i}
            onClick={() => setMain(img)}
            className={`h-20 w-20 rounded-xl border ${main === img ? "border-blue-500" : "border-gray-200"} bg-white shrink-0`}
            title={`image ${i + 1}`}
          >
            <img src={img} alt={`thumb ${i}`} className="w-full h-full object-contain p-2" />
          </button>
        ))}
      </div>
    </div>
  );
}
