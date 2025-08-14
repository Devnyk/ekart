import { useEffect, useState } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Search } from "lucide-react";

export default function SearchBar() {
  const [params] = useSearchParams();
  const [q, setQ] = useState(params.get("q") ?? "");
  const navigate = useNavigate();

  useEffect(() => {
    setQ(params.get("q") ?? "");
  }, [params]);

  const onSubmit = (e) => {
    e.preventDefault();
    const base = q.trim() ? `/?q=${encodeURIComponent(q.trim())}` : "/";
    navigate(base);
  };

  return (
    <form onSubmit={onSubmit} className="flex items-center bg-white rounded-xl overflow-hidden shadow-sm">
      <input
        className="flex-1 px-4 py-2 text-gray-800 outline-none"
        placeholder="Search shoes, brands…"
        value={q}
        onChange={(e) => setQ(e.target.value)}
      />
      <button className="px-3 sm:px-4 py-2 bg-yellow-400 text-gray-900 font-semibold">
        <Search className="w-5 h-5" />
      </button>
    </form>
  );
}
