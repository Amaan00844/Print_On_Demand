"use client";

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import apiClient from '@/lib/api/client';
import { useCartStore } from '@/lib/store/cartStore';
import { Button } from '@/components/ui/button';
import { 
  ChevronLeft, 
  ShoppingBag, 
  Sparkles, 
  ShieldCheck, 
  Truck, 
  ArrowRight,
  Maximize2,
  Zap,
  Box,
  Cpu
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function ProductDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const { addToCart } = useCartStore();
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [selectedVariant, setSelectedVariant] = useState<any>(null);
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await apiClient.get(`/products/${id}`);
        setProduct(data);
        if (data.variants?.length > 0) {
          setSelectedVariant(data.variants[0]);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    if (id) fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    if (!product) return;
    addToCart(
      product._id,
      undefined, 
      quantity,
      selectedVariant?.price || product.basePrice
    );
    setAdded(true);
    setTimeout(() => setAdded(false), 3000);
  };

  if (loading) {
     return (
        <div className="min-h-screen bg-deep-vault flex items-center justify-center">
           <div className="w-12 h-12 border-2 border-white/5 border-t-neon-lime rounded-full animate-spin" />
        </div>
     );
  }

  if (!product) {
     return (
        <div className="min-h-screen bg-deep-vault flex flex-col items-center justify-center p-8 noise">
           <h2 className="text-4xl font-black uppercase tracking-tighter mb-8 opacity-10">Product Not Found</h2>
           <Link href="/products">
              <Button className="rounded-full bg-neon-lime text-black px-12 h-16 font-black uppercase tracking-widest text-xs">Browse Products</Button>
           </Link>
        </div>
     );
  }

  return (
    <div className="min-h-screen bg-deep-vault text-white noise px-6 lg:px-12 pt-32 pb-40">
      <div className="max-w-screen-2xl mx-auto">
        {/* Navigation Breadcrumb */}
        <Link href="/products" className="inline-flex items-center gap-4 text-white/20 hover:text-neon-lime transition-all mb-16 group text-[11px] font-black uppercase tracking-[0.5em] relative">
          <ChevronLeft size={16} className="group-hover:-translate-x-2 transition-transform" /> 
          [ Back_To_Shop ]
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-start">
          {/* Visual Showcase - Hyper Precision */}
          <div className="lg:col-span-7 space-y-8">
            <motion.div 
               initial={{ opacity: 0, scale: 0.95 }}
               animate={{ opacity: 1, scale: 1 }}
               transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
               className="relative aspect-square w-full glass-dark rounded-genz overflow-hidden group shadow-[0_0_100px_rgba(0,0,0,0.5)] border border-white/5"
            >
              <div className="absolute inset-0 scanline opacity-30 pointer-events-none" />
              <div className="absolute inset-0 bg-gradient-to-br from-electric-blue/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-1000" />
              
              <Image
                src={product.images?.[0]?.url || 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop'}
                alt={product.name}
                fill
                className="object-contain p-12 lg:p-20 transition-transform duration-[2.5s] ease-out group-hover:scale-110 group-hover:rotate-1"
              />
              
              {/* Image Metadata Tags */}
              <div className="absolute top-10 left-10 flex flex-col gap-3">
                 <div className="glass px-4 py-2 rounded-lg border-white/5 text-[9px] font-black tracking-widest text-neon-lime">HIGH_QUALITY_PREVIEW</div>
                 <div className="glass px-4 py-2 rounded-lg border-white/5 text-[9px] font-black tracking-widest text-white/20">SKU_{id?.toString().slice(-4)}</div>
              </div>

              <button className="absolute bottom-10 right-10 w-14 h-14 glass rounded-2xl flex items-center justify-center text-white/20 hover:text-neon-lime hover:scale-110 transition-all border border-white/5">
                 <Maximize2 size={24} />
              </button>
            </motion.div>

            {/* Thumbnails */}
            <div className="grid grid-cols-4 gap-6">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="aspect-square glass-dark rounded-2xl border-2 border-transparent hover:border-neon-lime/40 transition-all cursor-pointer group p-4 overflow-hidden relative">
                   <div className="absolute inset-0 bg-neon-lime/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                   <div className="relative w-full h-full opacity-40 group-hover:opacity-100 transition-opacity">
                      <Image src={product.images?.[0]?.url || ''} alt="Thumbnail" fill className="object-contain" />
                   </div>
                </div>
              ))}
            </div>
          </div>

          {/* Configuration Panel */}
          <div className="lg:col-span-5 relative">
            <div className="absolute -top-40 -right-20 w-[400px] h-[400px] bg-cyber-pink/5 blur-[100px] rounded-full pointer-events-none" />
            
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="relative z-10"
            >
               <div className="flex items-center gap-4 mb-8">
                  <Cpu size={16} className="text-neon-lime" />
                  <span className="text-[11px] font-black uppercase tracking-[0.5em] text-neon-lime animate-pulse">{product.category} // Quality_Verified</span>
               </div>
               
               <h1 className="text-7xl lg:text-8xl font-black uppercase tracking-tighter leading-[0.85] mb-8 text-gradient italic">
                  {product.name}
               </h1>
               
               <div className="glass-dark p-8 rounded-3xl border border-white/5 mb-12">
                 <p className="font-medium text-lg lg:text-xl text-white/50 leading-relaxed mb-0">
                    {product.description}
                 </p>
               </div>

               <div className="flex items-baseline gap-6 mb-16">
                  <span className="text-7xl font-black tracking-tighter text-white">
                     ${(selectedVariant?.price || product.basePrice).toFixed(2)}
                  </span>
                  <div className="pb-3 text-[10px] font-black uppercase tracking-[0.4em] text-electric-blue flex items-center gap-3">
                     <Sparkles size={16} /> Premium Quality Product
                  </div>
               </div>

               {/* Configuration Selection */}
               {product.variants?.length > 0 && (
                 <div className="space-y-12 mb-16">
                   <div className="space-y-6">
                      <div className="flex items-center justify-between">
                         <label className="text-[10px] font-black uppercase tracking-[0.4em] text-white/20">Select Size</label>
                         <span className="text-[10px] font-black text-neon-lime">[ CHOOSE_SIZE ]</span>
                      </div>
                      <div className="flex flex-wrap gap-4">
                        {product.variants.map((v: any, i: number) => (
                          <button
                            key={i}
                            onClick={() => setSelectedVariant(v)}
                            className={`h-16 px-10 rounded-2xl border-2 text-[11px] font-black uppercase tracking-widest transition-all relative overflow-hidden group ${
                              selectedVariant?.sku === v.sku 
                              ? 'border-neon-lime bg-neon-lime text-black' 
                              : 'border-white/5 bg-white/5 text-white/40 hover:border-white/20 hover:text-white'
                            }`}
                          >
                            <span className="relative z-10">{v.name}</span>
                          </button>
                        ))}
                      </div>
                   </div>
                 </div>
               )}

               <div className="flex flex-col gap-6 mb-16">
                  <div className="h-24 glass rounded-3xl flex items-center justify-between px-10 border border-white/5 group">
                    <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="text-3xl font-black text-white/20 hover:text-neon-lime transition-all">-</button>
                    <div className="flex flex-col items-center">
                       <span className="text-xs font-black text-white/10 uppercase tracking-[0.3em] mb-1">Quantity</span>
                       <span className="text-3xl font-black tabular-nums">{quantity}</span>
                    </div>
                    <button onClick={() => setQuantity(quantity + 1)} className="text-3xl font-black text-white/20 hover:text-neon-lime transition-all">+</button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <Button 
                        onClick={handleAddToCart}
                        disabled={added}
                        className={`h-24 rounded-3xl font-black text-xs uppercase tracking-[0.4em] transition-all transform active:scale-95 shadow-[0_20px_40px_rgba(0,0,0,0.3)] relative overflow-hidden group ${
                          added ? 'bg-emerald-500 text-white' : 'bg-white text-black hover:bg-neon-lime transition-all'
                        }`}
                      >
                        <span className="relative z-10 flex items-center gap-4">
                          {added ? 'Added_To_Cart' : 'Add_To_Cart'}
                          <ShoppingBag size={20} strokeWidth={3} />
                        </span>
                      </Button>
                      
                      <Link href={`/editor/${id}`}>
                        <Button 
                          variant="outline"
                          className="w-full h-24 rounded-3xl border-white/10 hover:border-electric-blue glass text-white/40 hover:text-white font-black text-xs uppercase tracking-[0.4em] transition-all flex items-center justify-center gap-4 group"
                        >
                          Customize_Design <Sparkles size={20} className="text-electric-blue group-hover:rotate-12 transition-transform" />
                        </Button>
                      </Link>
                  </div>
               </div>

               {/* Shipping & Support Metadata */}
               <div className="grid grid-cols-2 gap-8 py-12 border-t border-white/5 relative bg-gradient-to-b from-white/5 to-transparent rounded-b-3xl px-8">
                  <div className="flex items-center gap-5 group">
                    <div className="w-12 h-12 rounded-2xl glass flex items-center justify-center border border-white/5 transition-all group-hover:rotate-[10deg] group-hover:bg-neon-lime/10">
                      <ShieldCheck size={24} className="text-neon-lime" />
                    </div>
                    <div className="flex flex-col">
                       <span className="text-[10px] font-black uppercase tracking-widest text-white/20 mb-1">Warranty</span>
                       <span className="text-[11px] font-black uppercase tracking-widest">Quality_Guarantee</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-5 group">
                    <div className="w-12 h-12 rounded-2xl glass flex items-center justify-center border border-white/5 transition-all group-hover:rotate-[-10deg] group-hover:bg-electric-blue/10">
                      <Truck size={24} className="text-electric-blue" />
                    </div>
                    <div className="flex flex-col">
                       <span className="text-[10px] font-black uppercase tracking-widest text-white/20 mb-1">Shipping</span>
                       <span className="text-[11px] font-black uppercase tracking-widest">Worldwide_Delivery</span>
                    </div>
                  </div>
               </div>
            </motion.div>
          </div>
        </div>

        {/* Technical Specification Section */}
        <section className="mt-40 pt-40 border-t border-white/5">
           <div className="flex items-center gap-6 mb-20">
              <h2 className="text-6xl lg:text-8xl font-black uppercase tracking-tighter">Product <span className="text-white/10">Features</span></h2>
              <div className="flex-1 h-px bg-white/5" />
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
             {[
               { icon: Zap, title: "High Output", desc: "Engineered for maximum utility in any environment." },
               { icon: Box, title: "Elite Material", desc: "Sourced from high-grade industrial composites." },
               { icon: Cpu, title: "Smart Mesh", desc: "Adaptive structure for perfect fit and durability." }
             ].map((spec, i) => (
                <div key={i} className="glass-dark p-12 rounded-genz border border-white/5 group hover:border-white/10 transition-all">
                   <spec.icon size={40} className="text-neon-lime mb-8 group-hover:scale-125 transition-transform" />
                   <h4 className="text-xl font-black uppercase tracking-widest mb-4">{spec.title}</h4>
                   <p className="text-white/40 leading-relaxed font-medium">{spec.desc}</p>
                </div>
             ))}
           </div>
        </section>
      </div>
    </div>
  );
}
