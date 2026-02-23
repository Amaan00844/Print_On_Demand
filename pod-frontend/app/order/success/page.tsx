'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { CheckCircle, ShoppingBag, ArrowRight, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function OrderSuccessPage() {
  return (
    <div className="min-h-screen bg-white flex items-center justify-center pt-20 pb-40">
      <div className="container-nike max-w-2xl text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="mb-12"
        >
          <div className="w-24 h-24 bg-black rounded-full flex items-center justify-center mx-auto mb-8 shadow-xl">
            <CheckCircle size={48} className="text-white" />
          </div>
          
          <h1 className="text-5xl lg:text-7xl font-black uppercase tracking-tighter mb-6">
            THANK YOU FOR <br /> 
            <span className="text-gray-400">YOUR PURCHASE</span>
          </h1>
          
          <p className="text-xl text-gray-600 font-medium mb-12">
            Your custom creation is being processed. Come back soon for more incredible designs!
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="grid sm:grid-cols-2 gap-4"
        >
          <Link href="/products">
            <Button className="btn-nike w-full h-16 text-lg flex items-center justify-center gap-2 group">
              <ShoppingBag size={20} />
              Continue Shopping
            </Button>
          </Link>
          
          <Link href="/dashboard/orders">
            <Button variant="outline" className="w-full h-16 text-lg font-black border-2 border-black uppercase flex items-center justify-center gap-2 hover:bg-black hover:text-white transition-all">
              View Order History
              <ArrowRight size={20} />
            </Button>
          </Link>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-20 pt-12 border-t border-gray-100"
        >
          <div className="flex items-center justify-center gap-2 text-gray-400 font-bold uppercase tracking-widest text-xs">
            <Heart size={16} className="text-red-500" />
            <span>Made with passion by PODVAULT</span>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
