import { Link } from "react-router-dom";
import SearchBar from "./SearchBar";
import { ShoppingCart } from "lucide-react";

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 bg-gradient-to-r from-blue-600 to-indigo-600 backdrop-blur text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center gap-4">
        
        {/* Brand Logo */}
        <Link
          to="/"
          className="flex items-center gap-2 font-extrabold text-2xl tracking-tight transition-transform hover:scale-105"
        >
          <div className="bg-white rounded-full p-1 flex items-center justify-center shadow">
            <ShoppingCart className="w-6 h-6 text-blue-600" />
          </div>
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-yellow-300 to-white drop-shadow-sm">
            ShoeKart
          </span>
        </Link>

        {/* Search Bar */}
        <div className="flex-1 min-w-[200px]">
          <SearchBar />
        </div>

        {/* Navigation Links */}
        <nav className="flex items-center gap-6">
          <Link
            to="/products"
            className="hover:text-yellow-300 transition-colors font-medium"
          >
            Products
          </Link>
          <Link
            to="/about"
            className="hover:text-yellow-300 transition-colors font-medium"
          >
            About
          </Link>
          <Link
            to="/cart"
            className="relative hover:text-yellow-300 transition-colors"
          >
            <ShoppingCart className="w-5 h-5" />
            <span className="absolute -top-2 -right-2 bg-yellow-400 text-blue-900 text-xs font-bold px-1.5 py-0.5 rounded-full shadow">
              3
            </span>
          </Link>
        </nav>
      </div>
    </header>
  );
}
