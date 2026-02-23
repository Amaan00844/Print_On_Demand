'use client';

import { motion } from 'framer-motion';
import { ShieldCheck, Eye, Lock, FileText, ChevronRight } from 'lucide-react';

export default function PrivacyPage() {
  const sections = [
    { title: 'Data Collection', desc: 'We only collect essential information required to process your custom orders and improve your design experience.' },
    { title: 'Information Usage', desc: 'Your data is used strictly for fulfillment, order tracking, and periodic updates if youve opted in.' },
    { title: 'Security Protocol', desc: 'We utilize 256-bit SSL encryption for all data transfers. Your payment information is never stored on our servers.' },
    { title: 'Cookie Policy', desc: 'We use functional cookies to remember your design sessions and cart contents while you browse.' },
  ];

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
            <ShieldCheck size={16} />
            <span>Digital Sovereignty</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl lg:text-9xl font-black uppercase tracking-tighter leading-none mb-12"
          >
            PRIVACY <br />
            <span className="text-gray-300 italic">POLICY</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-2xl text-gray-600 font-medium leading-relaxed"
          >
            At PODVault, your creativity belongs to you, and so does your data. We are committed to radical transparency in how we handle your digital footprint.
          </motion.p>
        </div>

        {/* Content Sections */}
        <div className="space-y-12 mb-40">
           {sections.map((section, i) => (
             <motion.div
               key={i}
               initial={{ opacity: 0, x: -20 }}
               whileInView={{ opacity: 1, x: 0 }}
               viewport={{ once: true }}
               transition={{ delay: i * 0.1 }}
               className="group flex flex-col md:flex-row gap-12 p-12 hover:bg-gray-50 rounded-[3rem] transition-all border border-transparent hover:border-gray-100"
             >
                <div className="md:w-1/3">
                   <h3 className="text-[10px] font-black uppercase tracking-[0.5em] text-gray-400 mb-4 px-2">Ref_{i + 1}</h3>
                   <h2 className="text-3xl font-black uppercase tracking-tighter italic">{section.title}</h2>
                </div>
                <div className="flex-1">
                   <p className="text-xl text-gray-500 font-medium leading-relaxed">
                      {section.desc}
                   </p>
                </div>
                <div className="md:w-12 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                   <ChevronRight size={32} className="text-gray-200" />
                </div>
             </motion.div>
           ))}
        </div>

        {/* Legal Contact */}
        <div className="bg-black text-white p-20 rounded-[4rem] flex flex-col lg:flex-row items-center justify-between gap-12">
           <div className="space-y-6">
              <div className="flex items-center gap-4">
                 <Lock size={24} className="text-emerald-400" />
                 <h3 className="text-3xl font-black uppercase tracking-tight">Got Questions?</h3>
              </div>
              <p className="text-gray-400 font-medium">Contact our Data Protection Officer for any privacy-related inquiries.</p>
           </div>
           <div className="bg-white/5 p-8 rounded-3xl border border-white/10 text-center lg:text-left min-w-[300px]">
              <p className="text-[10px] font-black uppercase tracking-widest text-white/30 mb-2">Legal Inbox</p>
              <p className="text-xl font-bold">privacy@podvault.com</p>
           </div>
        </div>
      </div>
    </div>
  );
}
