'use client';

import { motion } from 'framer-motion';
import { RotateCcw, AlertTriangle, CheckCircle2, ShieldOff, ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

export default function ReturnsPage() {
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
            <RotateCcw size={16} />
            <span>Returns & Exchanges</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl lg:text-9xl font-black uppercase tracking-tighter leading-none mb-12"
          >
            OUR COMMITMENT <br />
            <span className="text-gray-300 italic text-red-100">TO QUALITY</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-2xl text-gray-600 font-medium leading-relaxed"
          >
            Because every PODVault product is custom-made to order, we approach returns with a unique focus on craftsmanship and customer satisfaction.
          </motion.p>
        </div>

        {/* Policy Grid */}
        <div className="grid lg:grid-cols-2 gap-12 mb-40">
           {/* Section 1: Non-Returnable */}
           <motion.div
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             className="p-16 bg-red-50 rounded-[4rem] border border-red-100"
           >
              <div className="w-20 h-20 bg-red-600 text-white rounded-[2rem] flex items-center justify-center mb-10 shadow-xl">
                 <ShieldOff size={32} />
              </div>
              <h3 className="text-4xl font-black uppercase tracking-tighter mb-8 text-red-950">Custom Exception</h3>
              <p className="text-xl text-red-900/60 font-medium leading-relaxed mb-10">
                 Since your items are uniquely manufactured with your personal designs, we cannot accept returns for:
              </p>
              <ul className="space-y-6">
                 {[
                   'Buyer change of mind',
                   'Wrong size selection',
                   'Incorrect address entry',
                   'Design or spelling errors made during customization'
                 ].map((item, i) => (
                    <li key={i} className="flex gap-4 items-start text-red-900/80 font-bold uppercase tracking-tight text-sm">
                       <AlertTriangle size={18} className="mt-0.5 shrink-0" />
                       {item}
                    </li>
                 ))}
              </ul>
           </motion.div>

           {/* Section 2: When we cover */}
           <motion.div
             initial={{ opacity: 0, y: 20 }}
             whileInView={{ opacity: 1, y: 0 }}
             viewport={{ once: true }}
             transition={{ delay: 0.2 }}
             className="p-16 bg-emerald-50 rounded-[4rem] border border-emerald-100"
           >
              <div className="w-20 h-20 bg-emerald-600 text-white rounded-[2rem] flex items-center justify-center mb-10 shadow-xl">
                 <CheckCircle2 size={32} />
              </div>
              <h3 className="text-4xl font-black uppercase tracking-tighter mb-8 text-emerald-950">Covered Issues</h3>
              <p className="text-xl text-emerald-900/60 font-medium leading-relaxed mb-10">
                 We take full responsibility and will issue a replacement or refund at no cost to you for:
              </p>
              <ul className="space-y-6">
                 {[
                   'Items that arrive damaged in transit',
                   'Manufacturing defects (stitching, zippers)',
                   'Printing errors (pixelation, color bleed)',
                   'Wrong item sent'
                 ].map((item, i) => (
                    <li key={i} className="flex gap-4 items-start text-emerald-900/80 font-bold uppercase tracking-tight text-sm">
                       <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
                       {item}
                    </li>
                 ))}
              </ul>
           </motion.div>
        </div>

        {/* Process Card */}
        <div className="bg-black text-white p-20 lg:p-32 rounded-[4rem] text-center">
           <h2 className="text-5xl lg:text-7xl font-black uppercase tracking-tighter mb-10">How to File <br /> A Claim</h2>
           <p className="text-xl text-gray-400 mb-16 max-w-2xl mx-auto font-medium">
              If your order falls under our covered issues, please submit a claim within 30 days of delivery.
           </p>
           <div className="grid md:grid-cols-3 gap-12 mb-20 text-left">
              {[
                { step: '01', title: 'Capture Data', desc: 'Take clear photos of the damage or printing error.' },
                { step: '02', title: 'Submit Request', desc: 'Contact our support team with your order number.' },
                { step: '03', title: 'Resolution', desc: 'We will process a replacement within 48 hours.' }
              ].map((item, i) => (
                 <div key={i} className="space-y-6">
                    <span className="text-6xl font-black text-gray-800 tracking-tighter italic">{item.step}</span>
                    <h4 className="text-2xl font-black uppercase tracking-tight">{item.title}</h4>
                    <p className="text-gray-400 font-medium leading-relaxed">{item.desc}</p>
                 </div>
              ))}
           </div>
           <Link href="/contact">
             <Button className="bg-white text-black hover:bg-gray-200 h-20 px-16 rounded-full font-black text-xl uppercase tracking-widest transition-all group">
                Begin Claim Process
                <ArrowRight className="ml-4 group-hover:translate-x-2 transition-transform" />
             </Button>
           </Link>
        </div>
      </div>
    </div>
  );
}
