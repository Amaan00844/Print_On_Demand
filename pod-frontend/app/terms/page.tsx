'use client';

import { motion } from 'framer-motion';
import { Gavel, Scale, FileText, AlertCircle, ShieldCheck } from 'lucide-react';

export default function TermsPage() {
  const points = [
    { title: 'Intellectual Property', desc: 'You retain all rights to the designs you upload. By using our service, you grant PODVault a limited license to fulfill your orders.' },
    { title: 'Content Guidelines', desc: 'We do not print content that promotes hate speech, violence, or infringes on registered trademarks of others.' },
    { title: 'Payment & Pricing', desc: 'All prices are in USD. We reserve the right to adjust pricing based on material costs or shipping fluctuations.' },
    { title: 'Termination', desc: 'We reserve the right to suspend accounts that repeatedly violate our content guidelines or engage in fraudulent activity.' },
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
            <Gavel size={16} />
            <span>Usage Guidelines</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl lg:text-9xl font-black uppercase tracking-tighter leading-none mb-12"
          >
            TERMS OF <br />
            <span className="text-gray-300 italic">SERVICE</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-2xl text-gray-600 font-medium leading-relaxed"
          >
            This agreement dictates your relationship with the PODVault platform. By using our services, you agree to these fundamental protocols.
          </motion.p>
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-40">
           {points.map((point, i) => (
             <motion.div
               key={i}
               initial={{ opacity: 0, scale: 0.95 }}
               whileInView={{ opacity: 1, scale: 1 }}
               viewport={{ once: true }}
               transition={{ delay: i * 0.1 }}
               className="p-16 bg-gray-50 rounded-[4rem] border border-gray-100 group hover:border-black transition-all"
             >
                <div className="flex items-center gap-4 mb-8">
                   <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center border border-gray-200 shadow-sm group-hover:shadow-lg transition-all">
                      <FileText size={20} className="text-gray-400 group-hover:text-black transition-colors" />
                   </div>
                   <h3 className="text-2xl font-black uppercase tracking-tight italic">{point.title}</h3>
                </div>
                <p className="text-lg text-gray-500 font-medium leading-relaxed">
                   {point.desc}
                </p>
             </motion.div>
           ))}
        </div>

        {/* Summary Box */}
        <div className="bg-gray-50 border border-gray-100 p-12 lg:p-20 rounded-[4rem] relative overflow-hidden">
           <div className="absolute top-0 right-0 p-12 opacity-5">
              <Scale size={300} />
           </div>
           <div className="relative z-10 max-w-2xl">
              <div className="flex items-center gap-4 mb-8">
                 <AlertCircle size={24} className="text-amber-500" />
                 <h4 className="text-xl font-black uppercase tracking-tight text-amber-500">Legal Disclaimer</h4>
              </div>
              <p className="text-lg text-gray-500 font-medium leading-relaxed italic mb-8">
                 "Our terms are designed to protect both the creator and the platform. We encourage you to read the full documentation before uploading sensitive or high-value intellectual property."
              </p>
              <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-gray-400">
                 <ShieldCheck size={14} />
                 <span>Last Updated: February 14, 2026</span>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
}
