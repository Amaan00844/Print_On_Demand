'use client';

import Link from "next/link";
import { ShoppingBag, User as UserIcon, Menu, Search, Heart } from "lucide-react";
import { useCartStore } from "@/lib/store/cartStore";
import { useAuthStore } from "@/lib/store/authStore";
import { useEffect } from "react";

export default function Navbar() {
  const { items, fetchCart } = useCartStore();
  const { user } = useAuthStore();
  
  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  const cartCount = items.reduce((total, item) => total + item.quantity, 0);

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <nav className="container-nike h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 bg-black rounded flex items-center justify-center text-white transition-transform group-hover:scale-110">
            <span className="font-black text-xl">P</span>
          </div>
          <span className="text-2xl font-black tracking-tight uppercase">PODVAULT</span>
        </Link>
        
        {/* Desktop Navigation */}
        <div className="hidden lg:flex items-center gap-8 text-[11px] font-black uppercase tracking-[0.2em] absolute left-1/2 -translate-x-1/2">
          <Link href="/" className="hover:text-gray-400 transition-colors">
            Home
          </Link>
          <Link href="/products" className="hover:text-gray-400 transition-colors">
            Shop
          </Link>
          <Link href="/dashboard/designs" className="hover:text-gray-400 transition-colors">
            My Designs
          </Link>
          <Link href="/dashboard/orders" className="hover:text-gray-400 transition-colors">
            Orders
          </Link>
          <Link href="/about" className="hover:text-gray-400 transition-colors">
            About
          </Link>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2 md:gap-4">
          <button className="hidden md:flex p-2 hover:bg-gray-100 rounded-full transition-colors">
            <Search size={20} />
          </button>
          <button className="hidden md:flex p-2 hover:bg-gray-100 rounded-full transition-colors">
            <Heart size={20} />
          </button>
          <Link href="/cart" className="relative p-2 hover:bg-gray-100 rounded-full transition-colors">
            <ShoppingBag size={20} />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-black text-white text-[9px] font-black rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>
          <Link href={user ? "/profile" : "/login"} className="hidden md:flex p-2 hover:bg-gray-100 rounded-full transition-colors">
            <UserIcon size={20} />
          </Link>
          <button className="lg:hidden p-2">
            <Menu size={24} />
          </button>
        </div>
      </nav>
    </header>
  );
}
