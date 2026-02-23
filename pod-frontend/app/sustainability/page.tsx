'use client';

import { motion } from 'framer-motion';
import { Leaf, Recycle, Wind, Droplets, ArrowRight, ShieldCheck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';

export default function SustainabilityPage() {
  return (
    <div className="min-h-screen bg-white pt-32 pb-40">
      <div className="container-nike">
        {/* Header Section */}
        <div className="max-w-4xl mb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3 text-sm font-black uppercase tracking-widest text-emerald-600 mb-6"
          >
            <Leaf size={16} />
            <span>Eco-Friendly Mission</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl lg:text-9xl font-black uppercase tracking-tighter leading-none mb-12"
          >
            MADE FOR <br />
            <span className="text-gray-300 italic text-emerald-100">TOMORROW</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-2xl text-gray-600 font-medium leading-relaxed"
          >
            Sustainability isn't a feature; it's our foundation. From organic cotton to zero-waste printing, we are reimagining manufacturing for a planet that deserves better.
          </motion.p>
        </div>

        {/* Commitments Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-40">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative h-[600px] rounded-[4rem] overflow-hidden group"
          >
            <Image
              src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?q=80&w=1200&auto=format&fit=crop"
              alt="Nature"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent p-16 flex flex-col justify-end">
              <Recycle size={64} className="text-emerald-400 mb-8" />
              <h3 className="text-4xl font-black text-white uppercase tracking-tighter mb-4">Zero Waste Printing</h3>
              <p className="text-white/70 text-lg font-medium">Our print-on-demand model means we only produce what's ordered, eliminating inventory waste and landfills.</p>
            </div>
          </motion.div>

          <motion.div
             initial={{ opacity: 0, scale: 0.95 }}
             whileInView={{ opacity: 1, scale: 1 }}
             viewport={{ once: true }}
             transition={{ delay: 0.2 }}
             className="relative h-[600px] rounded-[4rem] overflow-hidden group"
          >
            <Image
              src="https://images.unsplash.com/photo-1594815550232-e615b7a40f32?q=80&w=1200&auto=format&fit=crop"
              alt="Ocean"
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/90 via-transparent to-transparent p-16 flex flex-col justify-end">
              <Droplets size={64} className="text-emerald-300 mb-8" />
              <h3 className="text-4xl font-black text-white uppercase tracking-tighter mb-4">Water Scarcity</h3>
              <p className="text-white/70 text-lg font-medium">We use dry-ink technology that saves millions of liters of water compared to traditional dyeing processes.</p>
            </div>
          </motion.div>
        </div>

        {/* Stats Row */}
        <div className="grid md:grid-cols-3 gap-12 mb-40 border-y border-gray-100 py-24">
          {[
            { label: 'Organic Materials', value: '100%', detail: 'GOTS certified organic cotton' },
            { label: 'CO2 Offset', value: '500k', detail: 'Tons of carbon neutralized annually' },
            { label: 'Renewable energy', value: '85%', detail: 'Powering our production facilities' }
          ].map((stat, i) => (
            <div key={i} className="text-center">
               <p className="text-6xl lg:text-8xl font-black mb-4 tabular-nums text-emerald-600">{stat.value}</p>
               <p className="text-sm font-black uppercase tracking-[0.2em] mb-2">{stat.label}</p>
               <p className="text-gray-400 text-sm font-medium">{stat.detail}</p>
            </div>
          ))}
        </div>

        {/* Ethics Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-emerald-50 p-16 lg:p-24 rounded-[4rem] flex flex-col lg:flex-row items-center gap-16"
        >
          <div className="flex-1">
            <div className="w-20 h-20 bg-emerald-600 rounded-3xl flex items-center justify-center text-white mb-10">
               <ShieldCheck size={40} />
            </div>
            <h3 className="text-4xl lg:text-6xl font-black uppercase tracking-tighter mb-8 text-emerald-950">Ethical Sourcing</h3>
            <p className="text-xl text-emerald-900/60 font-medium leading-relaxed mb-12">
              We partner exclusively with factories that provide living wages, safe conditions, and regular auditing. Transparency is our mandate.
            </p>
            <Link href="/about">
              <Button className="bg-emerald-600 hover:bg-emerald-700 text-white h-16 px-12 rounded-full font-black uppercase tracking-widest text-xs">
                Learn About Our Standards
              </Button>
            </Link>
          </div>
          <div className="flex-1 w-full relative h-[400px] rounded-[3rem] overflow-hidden shadow-2xl">
            <Image
              src="https://images.unsplash.com/photo-1544027993-37dbfe43562a?q=80&w=1200&auto=format&fit=crop"
              alt="People"
              fill
              className="object-cover"
            />
          </div>
        </motion.div>
      </div>
    </div>
  );
}
