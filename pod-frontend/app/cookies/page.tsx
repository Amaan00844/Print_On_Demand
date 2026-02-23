'use client';

import { motion } from 'framer-motion';
import { Database, ShieldCheck, Settings, Info, Cookie } from 'lucide-react';

export default function CookiesPage() {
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
            <Cookie size={16} />
            <span>Digital Fingerprint Protocol</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl lg:text-9xl font-black uppercase tracking-tighter leading-none mb-12"
          >
            COOKIE <br />
            <span className="text-gray-300 italic">LOGISTICS</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-2xl text-gray-600 font-medium leading-relaxed"
          >
            Small files, big impact. We use cookies to streamline your design workflow and remember your preferences across sessions.
          </motion.p>
        </div>

        {/* Categories */}
        <div className="grid lg:grid-cols-3 gap-8 mb-40">
           {[
             { title: 'Functional', icon: Settings, desc: 'Critical for site stability, design saving, and checkout processes.' },
             { title: 'Analytics', icon: Database, desc: 'Helping us understand how users navigate the studio to improve UI/UX.' },
             { title: 'Performance', icon: ShieldCheck, desc: 'Optimizing load times for premium image previews and high-res assets.' }
           ].map((item, i) => (
             <motion.div
               key={i}
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               transition={{ delay: i * 0.1 }}
               className="p-12 bg-gray-50 rounded-[3rem] border border-gray-100 group hover:border-black transition-all"
             >
                <div className="w-16 h-16 bg-white rounded-3xl flex items-center justify-center border border-gray-100 shadow-sm group-hover:shadow-lg transition-all mb-10">
                   <item.icon size={28} className="text-gray-400 group-hover:text-black transition-colors" />
                </div>
                <h3 className="text-2xl font-black uppercase tracking-tight mb-4">{item.title}</h3>
                <p className="text-gray-500 font-medium leading-relaxed">{item.desc}</p>
             </motion.div>
           ))}
        </div>

        {/* Interaction Info */}
        <div className="bg-black text-white p-20 lg:p-32 rounded-[4rem] text-center">
           <Info size={48} className="text-gray-800 mx-auto mb-10" />
           <h2 className="text-4xl lg:text-6xl font-black uppercase tracking-tighter mb-10">Manage Your <br /> Preferences</h2>
           <p className="text-xl text-gray-400 mb-16 max-w-2xl mx-auto font-medium leading-relaxed">
              You can control or delete cookies through your browser settings at any time. Note that disabling essential cookies may impact your ability to save designs or checkout.
           </p>
           <div className="flex flex-wrap justify-center gap-4">
              <div className="bg-white/5 px-8 py-4 rounded-full text-xs font-black uppercase tracking-widest border border-white/10 hover:border-white transition-colors cursor-pointer">
                 Clear Session Data
              </div>
              <div className="bg-white/5 px-8 py-4 rounded-full text-xs font-black uppercase tracking-widest border border-white/10 hover:border-white transition-colors cursor-pointer">
                 Manage Tracking
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
