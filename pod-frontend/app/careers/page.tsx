'use client';

import { motion } from 'framer-motion';
import { Briefcase, Zap, Globe, Users, ArrowRight, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';

export default function CareersPage() {
  const positions = [
    { title: 'Senior Product Designer', category: 'Design', location: 'Remote / New York' },
    { title: 'Full Stack Engineer', category: 'Engineering', location: 'Remote / Berlin' },
    { title: 'Social Media Manager', category: 'Marketing', location: 'Los Angeles' },
    { title: 'Customer Experience Lead', category: 'Support', location: 'Remote' },
  ];

  return (
    <div className="min-h-screen bg-white pt-32 pb-40">
      <div className="container-nike">
        {/* Hero Section */}
        <div className="max-w-4xl mb-32">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-3 text-sm font-black uppercase tracking-widest text-gray-400 mb-6"
          >
            <Briefcase size={16} />
            <span>Join the Legacy</span>
          </motion.div>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-6xl lg:text-9xl font-black uppercase tracking-tighter leading-none mb-12"
          >
            WORK AT <br />
            <span className="text-gray-300 italic">PODVAULT</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-2xl text-gray-600 font-medium leading-relaxed"
          >
            We are building the future of personalized merchandise. Join a remote-first team of creators, engineers, and visionaries dedicated to empowering individual brands.
          </motion.p>
        </div>

        {/* Culture Grid */}
        <div className="grid lg:grid-cols-3 gap-8 mb-40">
          {[
            { icon: Globe, title: 'Remote First', desc: 'Work from anywhere in the world. We believe in talent, not time zones.' },
            { icon: Zap, title: 'Impact Driven', desc: 'Every line of code and every design choice empowers thousands of creators.' },
            { icon: Heart, title: 'Radical Care', desc: 'Premium health insurance, parental leave, and mental health support.' }
          ].map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-12 bg-gray-50 rounded-[3rem] border border-gray-100"
            >
              <item.icon size={40} className="mb-8" />
              <h3 className="text-2xl font-black uppercase tracking-tight mb-4">{item.title}</h3>
              <p className="text-gray-500 font-medium leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Current Openings */}
        <div className="mb-40">
          <h2 className="text-4xl font-black uppercase tracking-tighter mb-16 px-4 border-l-8 border-black">Open Roles</h2>
          <div className="space-y-4">
            {positions.map((pos, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="group flex flex-col md:flex-row md:items-center justify-between p-10 hover:bg-black hover:text-white transition-all duration-500 cursor-pointer border-b border-gray-100"
              >
                <div>
                  <h4 className="text-2xl font-black uppercase tracking-tight mb-2">{pos.title}</h4>
                  <div className="flex gap-6 text-sm font-bold uppercase tracking-widest text-gray-400 group-hover:text-gray-500 transition-colors">
                    <span>{pos.category}</span>
                    <span>{pos.location}</span>
                  </div>
                </div>
                <ArrowRight size={32} className="mt-6 md:mt-0 opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-4" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="bg-black text-white p-20 rounded-[4rem] text-center"
        >
          <h3 className="text-4xl lg:text-6xl font-black uppercase tracking-tighter mb-8">
            Dont see a fit?
          </h3>
          <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto font-medium">
            We are always looking for exceptional talent. Tell us why you belong at PODVault.
          </p>
          <Button className="bg-white text-black hover:bg-gray-200 h-20 px-16 rounded-full font-black text-xl uppercase tracking-widest transition-all">
            General Application
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
