"use client";

import { useEffect, useState } from 'react';
import apiClient from '@/lib/api/client';
import { motion } from 'framer-motion';
import { 
  Palette, 
  Trash2, 
  ExternalLink, 
  ShoppingBag,
  Clock,
  ArrowRight,
  Plus
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function MyDesignsPage() {
  const [designs, setDesigns] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDesigns = async () => {
      try {
        const { data } = await apiClient.get('/designs');
        setDesigns(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchDesigns();
  }, []);

  const handleDelete = async (id: string) => {
    if (confirm('Are you sure you want to delete this design?')) {
      try {
        await apiClient.delete(`/designs/${id}`);
        setDesigns(designs.filter(d => d._id !== id));
      } catch (err) {
        console.error(err);
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-deep-vault flex items-center justify-center">
        <div className="w-12 h-12 border-2 border-white/5 border-t-neon-lime rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white text-black pt-32 pb-60 lg:px-20 px-6">
      <div className="max-w-screen-2xl mx-auto relative z-10">
        <div className="flex flex-col lg:flex-row items-end justify-between gap-12 mb-24">
           <div>
              <div className="flex items-center gap-4 mb-6">
                 <div className="h-[2px] w-12 bg-black" />
                 <span className="text-[10px] font-black uppercase tracking-[0.5em] text-gray-400">Design Studio</span>
              </div>
              <h1 className="text-6xl lg:text-8xl font-black uppercase tracking-tight leading-[0.85] text-black">MY <br /> <span className="text-gray-300">VAULT</span></h1>
              <p className="text-gray-500 font-bold text-[10px] uppercase tracking-[0.4em] mt-6 leading-relaxed">Your curated collection of custom-designed assets.</p>
           </div>
           
           <Link href="/products">
              <Button className="h-16 px-10 bg-white border-2 border-black text-black rounded-full font-black text-[10px] uppercase tracking-[0.3em] hover:bg-black hover:text-white transition-all flex items-center gap-4 active:scale-95 shadow-xl shadow-black/5">
                New Design <Plus size={18} />
              </Button>
           </Link>
        </div>

        {designs.length === 0 ? (
          <div className="py-40 text-center bg-gray-50 rounded-[3rem] border border-gray-100">
            <Palette size={48} className="mx-auto mb-8 text-gray-200" />
            <h2 className="text-3xl font-black uppercase tracking-tight mb-4 text-black">Workspace <span className="text-gray-300">Empty</span></h2>
            <p className="text-gray-400 font-bold uppercase tracking-widest text-[10px] mb-12">No custom blueprints found in your personal archive.</p>
            <Link href="/products">
              <Button className="h-14 px-10 bg-black text-white rounded-full font-black text-[10px] uppercase tracking-widest hover:bg-gray-800 transition-all">
                Access Catalog
              </Button>
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-10">
            {designs.map((design, idx) => (
              <motion.div
                key={design._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className="group relative bg-white rounded-[2.5rem] border border-gray-100 overflow-hidden hover:border-black/10 transition-all duration-500 hover:shadow-2xl hover:shadow-black/5"
              >
                {/* Preview Image */}
                <div className="aspect-square relative flex items-center justify-center p-10 bg-gray-50/50">
                  <img 
                    src={design.previewImage} 
                    alt={design.name} 
                    className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-700 pointer-events-none drop-shadow-2xl"
                  />
                  <div className="absolute top-6 right-6 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button 
                      onClick={() => handleDelete(design._id)}
                      className="p-3 bg-white text-gray-400 hover:text-red-500 rounded-xl transition-all shadow-xl border border-gray-100"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>

                {/* Info Block */}
                <div className="p-8 space-y-6">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-xl font-black uppercase tracking-tight mb-1 truncate max-w-[150px]">{design.name}</h3>
                      <div className="flex items-center gap-2 text-[9px] font-bold uppercase tracking-widest text-gray-400">
                        <Clock size={10} /> {new Date(design.createdAt).toLocaleDateString()}
                      </div>
                    </div>
                    <div className="text-right">
                       <p className="text-[8px] font-black uppercase tracking-[0.2em] text-gray-300 mb-1">Unit Value</p>
                       <p className="text-xl font-black tabular-nums tracking-tighter">${design.product?.basePrice?.toFixed(2) || '29.99'}</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <Link href={`/editor/${design.product?._id}?designId=${design._id}`} className="block">
                      <Button className="w-full h-12 bg-gray-50 text-gray-400 hover:text-black hover:bg-gray-100 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all">
                        Refine
                      </Button>
                    </Link>
                    <Link href={`/products/${design.product?._id}`} className="block">
                      <Button className="w-full h-12 bg-black text-white hover:bg-gray-800 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all shadow-lg active:scale-95">
                         Order
                      </Button>
                    </Link>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
