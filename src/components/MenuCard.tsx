"use client";

import Image from "next/image";
import { MenuItem } from "@/lib/api";
import { useCart } from "@/context/CartContext";

interface Props {
  item: MenuItem;
}

export default function MenuCard({ item }: Props) {
  const { items, addItem, updateQuantity } = useCart();
  const cartItem = items.find((i) => i.id === item.id);
  const qty = cartItem?.quantity ?? 0;

  return (
    <div className="card flex flex-col hover:shadow-md transition-shadow duration-200">
      <div className="relative h-44 w-full bg-gray-100">
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <span className="absolute top-2 left-2 bg-white/90 text-orange-600 text-xs font-semibold px-2 py-0.5 rounded-full backdrop-blur-sm">
          {item.category}
        </span>
      </div>

      <div className="p-4 flex flex-col flex-1">
        <h3 className="font-semibold text-gray-900 text-base">{item.name}</h3>
        <p className="text-xs text-gray-500 mt-1 flex-1 line-clamp-2">{item.description}</p>

        <div className="mt-4 flex items-center justify-between">
          <span className="text-orange-600 font-bold text-lg">${item.price.toFixed(2)}</span>

          {qty === 0 ? (
            <button
              onClick={() => addItem(item)}
              className="btn-primary text-sm px-4 py-2"
            >
              Add to Cart
            </button>
          ) : (
            <div className="flex items-center gap-2">
              <button
                onClick={() => updateQuantity(item.id, qty - 1)}
                className="h-8 w-8 rounded-full border border-gray-300 hover:border-orange-400 flex items-center justify-center text-gray-700 font-bold transition-colors"
              >
                −
              </button>
              <span className="w-5 text-center font-semibold text-gray-900">{qty}</span>
              <button
                onClick={() => updateQuantity(item.id, qty + 1)}
                className="h-8 w-8 rounded-full bg-orange-500 hover:bg-orange-600 flex items-center justify-center text-white font-bold transition-colors"
              >
                +
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
