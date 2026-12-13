'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { Truck, Globe, ShieldCheck, Clock, MapPin, Package } from 'lucide-react';

export default function ShippingPage() {
  return (
    <div className="min-h-screen bg-white pt-32 pb-40">
      <div className="container-nike">
        {/* Header */}
        <div className="max-w-4xl mb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3 text-sm font-black uppercase tracking-widest text-gray-400 mb-6"
          >
            <Truck size={16} />
            <span>Logistics & Delivery</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl lg:text-9xl font-black uppercase tracking-tighter leading-none mb-12"
          >
            GLOBAL <br />
            <span className="text-gray-300 italic">FULFILLMENT</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-2xl text-gray-600 font-medium leading-relaxed"
          >
            We ship your custom creations from our worldwide network of production hubs to ensure the fastest delivery and smallest carbon footprint possible.
          </motion.p>
        </div>

        {/* Methods Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-40">
           <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="p-16 bg-gray-50 rounded-[4rem] border border-gray-100 flex flex-col justify-between"
           >
              <div>
                 <div className="w-20 h-20 bg-black text-white rounded-[2rem] flex items-center justify-center mb-10 shadow-xl">
                    <Truck size={32} />
                 </div>
                 <h3 className="text-4xl font-black uppercase tracking-tighter mb-6">Standard Shipping</h3>
                 <p className="text-lg text-gray-500 font-medium leading-relaxed mb-12">Reliable and cost-effective delivery via our network of local carriers including USPS, DHL, and Royal Mail.</p>
              </div>
              <div className="space-y-4">
                 <div className="flex justify-between border-b border-gray-200 pb-4">
                    <span className="text-xs font-black uppercase tracking-widest text-gray-400">Delivery Time</span>
                    <span className="text-sm font-bold uppercase tracking-tight">5-10 Business Days</span>
                 </div>
                 <div className="flex justify-between border-b border-gray-200 pb-4 text-emerald-600">
                    <span className="text-xs font-black uppercase tracking-widest">Rate</span>
                    <span className="text-sm font-black uppercase tracking-widest">Calculated at Checkout</span>
                 </div>
              </div>
           </motion.div>

           <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="p-16 bg-black text-white rounded-[4rem] flex flex-col justify-between shadow-2xl"
           >
              <div>
                 <div className="w-20 h-20 bg-white text-black rounded-[2rem] flex items-center justify-center mb-10">
                    <Globe size={32} />
                 </div>
                 <h3 className="text-4xl font-black uppercase tracking-tighter mb-6">Express Delivery</h3>
                 <p className="text-lg text-gray-400 font-medium leading-relaxed mb-12">Priority fulfillment and fastest possible transit times for when your custom creations can't wait.</p>
              </div>
              <div className="space-y-4">
                 <div className="flex justify-between border-b border-white/10 pb-4">
                    <span className="text-xs font-black uppercase tracking-widest text-white/30">Delivery Time</span>
                    <span className="text-sm font-bold uppercase tracking-tight">2-5 Business Days</span>
                 </div>
                 <div className="flex justify-between border-b border-white/10 pb-4">
                    <span className="text-xs font-black uppercase tracking-widest text-white/30">Rate</span>
                    <span className="text-sm font-black uppercase tracking-widest">Flat $19.99</span>
                 </div>
              </div>
           </motion.div>
        </div>

        {/* Production Timeline Info */}
        <div className="mb-40 grid lg:grid-cols-2 gap-20 items-center">
           <div>
              <h2 className="text-5xl font-black uppercase tracking-tighter mb-10">The Production <br /> Cycle</h2>
              <div className="space-y-12">
                 {[
                   { icon: Clock, title: 'In Production', desc: 'Each item is custom made. Production typically takes 2-4 business days.' },
                   { icon: ShieldCheck, title: 'Quality Check', desc: 'Every product undergoes a 4-point manual inspection before dispatch.' },
                   { icon: Package, title: 'Dispatch', desc: 'Securely packaged in 100% recycled materials and handed off to carriers.' }
                 ].map((step, i) => (
                    <div key={i} className="flex gap-8">
                       <div className="flex flex-col items-center">
                          <div className="w-12 h-12 bg-gray-50 rounded-2xl flex items-center justify-center border border-gray-100">
                             <step.icon size={20} className="text-gray-400" />
                          </div>
                          {i < 2 && <div className="w-[1px] flex-1 bg-gray-100 my-4" />}
                       </div>
                       <div>
                          <h4 className="text-xl font-black uppercase tracking-tight mb-2">{step.title}</h4>
                          <p className="text-gray-500 font-medium leading-relaxed">{step.desc}</p>
                       </div>
                    </div>
                 ))}
              </div>
           </div>
           <div className="relative h-[600px] rounded-[3rem] overflow-hidden bg-gray-100">
              <Image
                src="https://images.unsplash.com/photo-1566576721346-d4a3b4eaad5b?q=80&w=1200&auto=format&fit=crop"
                alt="Delivery"
                fill
                className="object-cover"
              />
           </div>
        </div>
      </div>
    </div>
  );
}
