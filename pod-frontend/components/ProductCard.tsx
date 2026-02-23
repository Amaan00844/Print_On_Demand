"use client";

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ChevronRight, Plus } from 'lucide-react';

interface ProductCardProps {
  product: {
    _id: string;
    name: string;
    basePrice: number;
    images?: { url: string; alt: string }[];
    category: string;
  };
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/products/${product._id}`} className="group block h-full">
      <div className="flex flex-col h-full glass-dark rounded-genz overflow-hidden border border-white/5 transition-all duration-500 group-hover:border-neon-lime/30 group-hover:shadow-[0_0_50px_rgba(193,255,114,0.1)]">
        {/* Product Image Stage */}
        <div className="relative aspect-[4/5] w-full overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-neon-lime/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
          <Image
            src={product.images?.[0]?.url || 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop'}
            alt={product.images?.[0]?.alt || product.name}
            fill
            className="object-contain p-8 transition-transform duration-1000 ease-out group-hover:scale-110 group-hover:rotate-2"
          />
          
          {/* Neon Badge */}
          <div className="absolute top-6 left-6">
            <span className="px-3 py-1 bg-neon-lime text-black text-[8px] font-black uppercase tracking-widest rounded-full shadow-[0_0_15px_rgba(193,255,114,0.5)]">
              {product.category}
            </span>
          </div>

          {/* Quick Peek - Gen Z Style */}
          <div className="absolute bottom-6 right-6 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
            <div className="w-10 h-10 bg-white text-black rounded-lg flex items-center justify-center shadow-2xl rotate-45 group-hover:rotate-0 transition-transform duration-500">
              <Plus size={20} strokeWidth={3} className="-rotate-45 group-hover:rotate-0 transition-transform duration-500" />
            </div>
          </div>
        </div>

        {/* Product Meta */}
        <div className="p-8 flex-1 flex flex-col items-start bg-black/20">
          <div className="mb-4 w-full">
             <div className="flex justify-between items-start mb-2">
                <h3 className="text-2xl font-black uppercase tracking-tighter text-white leading-none">
                   {product.name}
                </h3>
             </div>
             <p className="text-[9px] font-black uppercase tracking-[0.3em] text-white/30 truncate">
                Artifact ID // {product._id.slice(-8).toUpperCase()}
             </p>
          </div>
          
          <div className="mt-auto flex items-center justify-between w-full">
            <span className="text-3xl font-black tracking-tighter text-white">
              ${product.basePrice.toFixed(2)}
            </span>
            <div className="w-8 h-[2px] bg-electric-blue group-hover:w-12 transition-all" />
          </div>
        </div>
      </div>
    </Link>
  );
}
