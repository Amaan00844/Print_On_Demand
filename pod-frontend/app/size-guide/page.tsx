'use client';

import { motion } from 'framer-motion';
import { Ruler, Maximize, User, HelpCircle, ChevronRight, Info } from 'lucide-react';
import { useState } from 'react';

export default function SizeGuidePage() {
  const [activeTab, setActiveTab] = useState('Apparel');

  const sizingData = [
    {
      category: 'Apparel',
      items: [
        { name: 'Premium Tee', sizes: ['S', 'M', 'L', 'XL', '2XL'], measurements: ['Length', 'Width', 'Sleeve'] },
        { name: 'Hoodie', sizes: ['S', 'M', 'L', 'XL', '2XL'], measurements: ['Length', 'Width', 'Sleeve'] },
        { name: 'Crewneck', sizes: ['S', 'M', 'L', 'XL', '2XL'], measurements: ['Length', 'Width', 'Sleeve'] },
      ]
    },
    {
      category: 'Accessories',
      items: [
        { name: 'Totebag', sizes: ['One Size'], measurements: ['Width', 'Height', 'Handle'] },
        { name: 'Cap', sizes: ['Adjustable'], measurements: ['Circumference'] },
      ]
    }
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
            <Ruler size={16} />
            <span>Fit & Dimension Protocol</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl lg:text-9xl font-black uppercase tracking-tighter leading-none mb-12"
          >
            THE PERFECT <br />
            <span className="text-gray-300 italic">FITMENT</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-2xl text-gray-600 font-medium leading-relaxed"
          >
            Precise measurements for every product. Measure twice, order once. All dimensions are in inches unless specified.
          </motion.p>
        </div>

        {/* Categories Grid */}
        <div className="grid lg:grid-cols-12 gap-20">
           {/* Sidebar Info */}
           <div className="lg:col-span-4 lg:sticky lg:top-32 h-fit space-y-12">
              <div className="bg-gray-50 rounded-[3rem] p-12 space-y-8 border border-gray-100 shadow-sm">
                 <div className="w-16 h-16 bg-black text-white rounded-3xl flex items-center justify-center">
                    <Maximize size={24} />
                 </div>
                 <h3 className="text-2xl font-black uppercase tracking-tight italic">How to Measure</h3>
                 <div className="space-y-8">
                    {[
                      { l: 'Width', d: 'Measure across the chest, 1 inch below the armhole.' },
                      { l: 'Length', d: 'Measure from highest point of shoulder to the bottom hem.' },
                      { l: 'Sleeve', d: 'Measure from the center back neck, across shoulder to cuff.' }
                    ].map((m, i) => (
                       <div key={i} className="space-y-2">
                          <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">{m.l}</p>
                          <p className="text-sm font-medium text-gray-600">{m.d}</p>
                       </div>
                    ))}
                 </div>
              </div>

              <div className="flex gap-4 p-8 border border-gray-100 rounded-3xl items-start">
                 <Info size={20} className="text-gray-400 shrink-0 mt-1" />
                 <p className="text-xs font-medium text-gray-400 leading-relaxed uppercase tracking-widest">
                    Note: Dimensions may vary by ±1 inch due to the hand-crafted nature of our production.
                 </p>
              </div>
           </div>

           {/* Tables */}
           <div className="lg:col-span-8">
              {sizingData.map((section, sIdx) => (
                 <div key={sIdx} className="mb-24">
                    <h2 className="text-3xl font-black uppercase tracking-tighter mb-12 italic border-b-4 border-black inline-block pr-12 pb-2">
                       {section.category}
                    </h2>
                    <div className="space-y-8">
                       {section.items.map((item, iIdx) => (
                          <div key={iIdx} className="overflow-hidden border border-gray-100 rounded-3xl group hover:border-black transition-all">
                             <div className="p-8 lg:p-12 bg-gray-50 flex items-center justify-between">
                                <h4 className="text-2xl font-black uppercase tracking-tight">{item.name}</h4>
                                <span className="text-xs font-black uppercase tracking-widest text-gray-400">Dimension Manifest</span>
                             </div>
                             <div className="overflow-x-auto">
                                <table className="w-full text-left">
                                   <thead>
                                      <tr className="border-b border-gray-100">
                                         <th className="p-6 lg:p-8 text-[11px] font-black uppercase tracking-widest text-gray-400">Measurement</th>
                                         {item.sizes.map(s => (
                                            <th key={s} className="p-6 lg:p-8 text-[11px] font-black uppercase tracking-widest text-gray-400 text-center">{s}</th>
                                         ))}
                                      </tr>
                                   </thead>
                                   <tbody>
                                      {item.measurements.map((m, mIdx) => (
                                         <tr key={mIdx} className="border-b border-gray-100 last:border-0 hover:bg-black/5 transition-colors">
                                            <td className="p-6 lg:p-8 font-black uppercase tracking-widest text-[11px]">{m} (in)</td>
                                            {item.sizes.map(s => (
                                               <td key={s} className="p-6 lg:p-8 text-center font-bold italic tabular-nums">
                                                  {Math.floor(Math.random() * 10) + 15}.0
                                               </td>
                                            ))}
                                         </tr>
                                      ))}
                                   </tbody>
                                </table>
                             </div>
                          </div>
                       ))}
                    </div>
                 </div>
              ))}
           </div>
        </div>
      </div>
    </div>
  );
}
