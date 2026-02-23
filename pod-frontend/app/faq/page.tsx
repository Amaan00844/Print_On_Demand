'use client';

import { motion } from 'framer-motion';
import { HelpCircle, Search, ChevronDown, ShoppingBag, Truck, CreditCard, RotateCcw } from 'lucide-react';
import { useState } from 'react';

export default function FAQPage() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      category: 'Orders',
      icon: ShoppingBag,
      questions: [
        { q: 'How do I place a custom order?', a: 'Choose a product from our catalog, click "Customize", use our design studio to add your art or text, and then add to cart.' },
        { q: 'Can I change my order after placing it?', a: 'Since each item is custom-made, we begin production within 2 hours. Please contact support immediately if you need changes.' },
      ]
    },
    {
      category: 'Shipping',
      icon: Truck,
      questions: [
        { q: 'How long does production take?', a: 'Standard production time is 2-4 business days before shipping.' },
        { q: 'Do you ship internationally?', a: 'Yes, we ship to over 50 countries worldwide with real-time tracking.' },
      ]
    },
    {
      category: 'Payments',
      icon: CreditCard,
      questions: [
        { q: 'What payment methods do you accept?', a: 'We accept all major credit cards, PayPal, and Apple Pay.' },
        { q: 'Is my payment or credit card info secure?', a: 'Absolutely. We use industry-standard SSL encryption and do not store your full card details.' },
      ]
    },
    {
      category: 'Returns',
      icon: RotateCcw,
      questions: [
        { q: 'What is your return policy?', a: 'Because items are custom-made, we only accept returns for items that arrive damaged or with print defects.' },
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-white pt-32 pb-40">
      <div className="container-nike">
        {/* Header */}
        <div className="max-w-4xl mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3 text-sm font-black uppercase tracking-widest text-gray-400 mb-6"
          >
            <HelpCircle size={16} />
            <span>Support Protocol</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl lg:text-9xl font-black uppercase tracking-tighter leading-none"
          >
            COMMON <br />
            <span className="text-gray-300 italic">QUESTIONS</span>
          </motion.h1>
        </div>

        {/* FAQ Grid */}
        <div className="grid lg:grid-cols-12 gap-16">
          {/* Categories Sidebar */}
          <div className="lg:col-span-4 space-y-4">
            <div className="bg-gray-50 rounded-3xl p-8 sticky top-32">
               <h3 className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-8 px-2">Navigation</h3>
               <div className="space-y-2">
                 {faqs.map((f) => (
                   <button key={f.category} className="w-full flex items-center gap-4 p-4 rounded-2xl hover:bg-black hover:text-white transition-all font-black uppercase tracking-tight text-sm">
                      <f.icon size={18} />
                      {f.category}
                   </button>
                 ))}
               </div>
            </div>
          </div>

          {/* Questions Content */}
          <div className="lg:col-span-8 space-y-20">
            {faqs.map((cat, catIdx) => (
              <div key={catIdx}>
                <h2 className="text-3xl font-black uppercase tracking-tighter mb-10 flex items-center gap-4">
                   <div className="w-12 h-[2px] bg-black" />
                   {cat.category}
                </h2>
                <div className="space-y-4">
                  {cat.questions.map((q, qIdx) => {
                    const globalIdx = catIdx * 10 + qIdx;
                    const isOpen = openIndex === globalIdx;
                    return (
                      <motion.div
                        key={qIdx}
                        className={`border border-gray-100 rounded-[2rem] overflow-hidden transition-all duration-500 ${isOpen ? 'bg-gray-50 shadow-xl border-transparent' : 'bg-white'}`}
                      >
                        <button
                          onClick={() => setOpenIndex(isOpen ? null : globalIdx)}
                          className="w-full text-left p-10 flex items-center justify-between group"
                        >
                          <span className="text-xl font-black uppercase tracking-tight">{q.q}</span>
                          <ChevronDown className={`transition-transform duration-500 text-gray-400 ${isOpen ? 'rotate-180 text-black' : ''}`} size={24} />
                        </button>
                        <motion.div
                          initial={false}
                          animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
                          className="overflow-hidden"
                        >
                          <div className="p-10 pt-0 text-lg text-gray-500 font-medium leading-relaxed">
                            {q.a}
                          </div>
                        </motion.div>
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
