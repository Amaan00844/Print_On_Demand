'use client';

import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Zap, MessageSquare, Globe } from 'lucide-react';
import { useState } from 'react';
import { Button } from '@/components/ui/button';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'general',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <div className="min-h-screen bg-white pt-32 pb-40">
      <div className="container-nike">
        {/* Header Section */}
        <div className="max-w-4xl mb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3 text-sm font-black uppercase tracking-widest text-gray-400 mb-6"
          >
            <MessageSquare size={16} />
            <span>Connection Core</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl lg:text-9xl font-black uppercase tracking-tighter leading-none mb-12"
          >
            TALK TO <br />
            <span className="text-gray-300 italic">PODVAULT</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-2xl text-gray-600 font-medium leading-relaxed"
          >
            Whether it's a technical query, a bulk order request, or just a design daydream, our team is energized to help you realize your vision.
          </motion.p>
        </div>

        <div className="grid lg:grid-cols-12 gap-24 items-start">
           {/* Sidebar: Contact Methods */}
           <div className="lg:col-span-4 space-y-8">
              <div className="p-10 bg-gray-50 rounded-[3rem] border border-gray-100 space-y-8">
                 <h3 className="text-[10px] font-black uppercase tracking-widest text-gray-400">Direct Channels</h3>
                 <div className="space-y-10">
                    {[
                      { icon: Mail, label: 'Email Protocol', value: 'support@podvault.com' },
                      { icon: Phone, label: 'Voice Link', value: '+1 (555) VOLT-POD' },
                      { icon: MapPin, label: 'Neural Hub', value: '123 Design St, SF, CA' }
                    ].map((item, i) => (
                       <div key={i} className="flex gap-6 group">
                          <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center border border-gray-100 shadow-sm group-hover:bg-black group-hover:text-white transition-all">
                             <item.icon size={20} />
                          </div>
                          <div>
                             <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">{item.label}</p>
                             <p className="text-sm font-bold uppercase tracking-tight">{item.value}</p>
                          </div>
                       </div>
                    ))}
                 </div>
              </div>

              <div className="p-10 bg-black text-white rounded-[3rem] space-y-8 shadow-2xl overflow-hidden relative group">
                 <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
                    <Globe size={160} />
                 </div>
                 <div className="relative z-10">
                    <h3 className="text-2xl font-black uppercase tracking-tight italic mb-4">Availability</h3>
                    <div className="space-y-4 text-[11px] font-black uppercase tracking-widest text-white/40">
                       <div className="flex justify-between border-b border-white/10 pb-4">
                          <span>Mon - Fri</span>
                          <span className="text-white">09:00 — 18:00</span>
                       </div>
                       <div className="flex justify-between border-b border-white/10 pb-4">
                          <span>Sat</span>
                          <span className="text-white">10:00 — 16:00</span>
                       </div>
                       <div className="flex justify-between text-red-500">
                          <span>Sun</span>
                          <span>OFFLINE</span>
                       </div>
                    </div>
                 </div>
              </div>
           </div>

           {/* Contact Form */}
           <div className="lg:col-span-8">
              <form onSubmit={handleSubmit} className="space-y-12">
                 <div className="grid md:grid-cols-2 gap-8">
                    <div className="space-y-4">
                       <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">Identification</label>
                       <input
                          type="text"
                          required
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full px-8 py-6 bg-gray-50 border border-transparent rounded-[2rem] focus:bg-white focus:border-black transition-all outline-none font-bold uppercase tracking-tight text-sm"
                          placeholder="Your full name"
                       />
                    </div>
                    <div className="space-y-4">
                       <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">Digital Address</label>
                       <input
                          type="email"
                          required
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full px-8 py-6 bg-gray-50 border border-transparent rounded-[2rem] focus:bg-white focus:border-black transition-all outline-none font-bold uppercase tracking-tight text-sm"
                          placeholder="email@vault.com"
                       />
                    </div>
                 </div>

                 <div className="space-y-4">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">Inquiry Subject</label>
                    <select
                       required
                       value={formData.subject}
                       onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                       className="w-full px-8 py-6 bg-gray-50 border border-transparent rounded-[2rem] focus:bg-white focus:border-black transition-all outline-none font-bold uppercase tracking-tight text-sm appearance-none"
                    >
                       <option value="general">General Inquiry</option>
                       <option value="support">Technical Support</option>
                       <option value="bulk">Bulk / Corporate Orders</option>
                       <option value="partnership">Collaboration</option>
                    </select>
                 </div>

                 <div className="space-y-4">
                    <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-4">Detailed Message</label>
                    <textarea
                       required
                       rows={6}
                       value={formData.message}
                       onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                       className="w-full px-8 py-8 bg-gray-50 border border-transparent rounded-[2rem] focus:bg-white focus:border-black transition-all outline-none font-bold uppercase tracking-tight text-sm resize-none"
                       placeholder="How can we empower your vision today?"
                    />
                 </div>

                 <Button
                    type="submit"
                    disabled={submitted}
                    className={`group w-full h-24 rounded-[2rem] text-xl font-black uppercase tracking-widest transition-all duration-500 scale-100 active:scale-95 ${
                       submitted ? 'bg-emerald-500 hover:bg-emerald-500' : 'bg-black hover:bg-gray-900'
                    }`}
                 >
                    <span className="flex items-center gap-4">
                       {submitted ? 'Transmission Received' : 'Initialize Transmission'}
                       {submitted ? <Zap size={24} className="animate-pulse" /> : <Send size={24} className="group-hover:translate-x-2 transition-transform" />}
                    </span>
                 </Button>

                 {submitted && (
                    <motion.p
                       initial={{ opacity: 0, y: 10 }}
                       animate={{ opacity: 1, y: 0 }}
                       className="text-center font-black uppercase tracking-widest text-[10px] text-emerald-600"
                    >
                       A representative will synchronize with you within 24 hours.
                    </motion.p>
                 )}
              </form>
           </div>
        </div>

        {/* Footer Accent */}
        <div className="mt-40 pt-20 border-t border-gray-100 flex flex-col items-center text-center">
           <Zap size={32} className="mb-6 text-gray-200" />
           <p className="text-[10px] font-black uppercase tracking-[0.5em] text-gray-300">PODVault Global Support Protocol // v2.4.0</p>
        </div>
      </div>
    </div>
  );
}
