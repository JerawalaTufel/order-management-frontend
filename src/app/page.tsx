"use client";

import { useEffect, useState } from "react";
import { fetchMenu, MenuItem } from "@/lib/api";
import MenuCard from "@/components/MenuCard";
import Link from "next/link";
import { useCart } from "@/context/CartContext";

const CATEGORIES = ["All", "Pizza", "Burgers", "Salads", "Wraps", "Pasta", "Sushi"];

export default function MenuPage() {
  const [menu, setMenu] = useState<MenuItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeCategory, setActiveCategory] = useState("All");
  const { totalItems, totalPrice } = useCart();

  useEffect(() => {
    fetchMenu()
      .then(setMenu)
      .catch((e) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);

  const filtered =
    activeCategory === "All"
      ? menu
      : menu.filter((m) => m.category === activeCategory);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      {/* Hero */}
      <div className="mb-8 rounded-2xl bg-gradient-to-r from-orange-500 to-orange-400 p-8 text-white">
        <h1 className="text-3xl sm:text-4xl font-bold mb-2">Hungry? We've got you. 🍕</h1>
        <p className="text-orange-100 text-sm sm:text-base">
          Browse our menu, add items to your cart, and get it delivered hot.
        </p>
      </div>

      {/* Category filter */}
      <div className="flex gap-2 flex-wrap mb-6">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`px-4 py-1.5 rounded-full text-sm font-medium border transition-all duration-200 ${
              activeCategory === cat
                ? "bg-orange-500 text-white border-orange-500 shadow"
                : "bg-white text-gray-600 border-gray-200 hover:border-orange-300 hover:text-orange-600"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Menu grid */}
      {loading && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="card animate-pulse">
              <div className="h-44 bg-gray-200" />
              <div className="p-4 space-y-3">
                <div className="h-4 bg-gray-200 rounded w-3/4" />
                <div className="h-3 bg-gray-200 rounded w-full" />
                <div className="h-3 bg-gray-200 rounded w-2/3" />
              </div>
            </div>
          ))}
        </div>
      )}

      {error && (
        <div className="text-center py-16">
          <p className="text-red-500 font-medium">{error}</p>
          <p className="text-gray-500 text-sm mt-1">Make sure the backend is running on port 5000.</p>
        </div>
      )}

      {!loading && !error && (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filtered.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>
      )}

      {/* Sticky cart bar */}
      {totalItems > 0 && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-[calc(100%-2rem)] max-w-sm">
          <Link href="/cart">
            <div className="bg-orange-500 hover:bg-orange-600 transition-colors text-white rounded-2xl px-5 py-3.5 flex items-center justify-between shadow-xl cursor-pointer">
              <span className="bg-orange-600 rounded-lg px-2 py-0.5 text-sm font-bold">
                {totalItems} item{totalItems !== 1 ? "s" : ""}
              </span>
              <span className="font-semibold">View Cart</span>
              <span className="font-bold">${totalPrice.toFixed(2)}</span>
            </div>
          </Link>
        </div>
      )}
    </div>
  );
}
