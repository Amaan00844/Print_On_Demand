'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Sparkles, Truck, Shield, Users, Award, Heart } from 'lucide-react';

export default function AboutPage() {
  const values = [
    { icon: Sparkles, title: 'Innovation', desc: 'Cutting-edge design tools and printing technology' },
    { icon: Heart, title: 'Quality', desc: 'Premium materials and meticulous attention to detail' },
    { icon: Users, title: 'Community', desc: 'Supporting creators and businesses worldwide' },
  ];

  const stats = [
    { number: '50K+', label: 'Happy Creators' },
    { number: '500K+', label: 'Products Delivered' },
    { number: '150+', label: 'Countries Served' },
    { number: '4.9/5', label: 'Customer Rating' },
  ];

  return (
    <div className="min-h-screen bg-white">
      {/* Hero */}
      <section className="relative h-[60vh] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1556740758-90de374c12ad?q=80&w=2000&auto=format&fit=crop"
          alt="About Us"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative h-full flex items-center justify-center text-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="heading-nike-xl text-white mb-6">ABOUT PODVAULT</h1>
            <p className="text-2xl text-white/90 max-w-3xl mx-auto font-light">
              Empowering creators to bring their designs to life
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission */}
      <section className="section-nike">
        <div className="container-nike max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="heading-nike-md mb-8">Our Mission</h2>
            <p className="text-xl text-gray-600 leading-relaxed">
              We believe everyone should have the power to create and sell custom products without the hassle of inventory, 
              printing, or shipping. PODVault provides professional-grade print-on-demand services that let you focus on what 
              you do best: creating amazing designs.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Stats */}
      <section className="section-nike bg-black text-white">
        <div className="container-nike">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-12">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-center"
              >
                <div className="text-5xl lg:text-6xl font-black mb-2">{stat.number}</div>
                <div className="text-gray-400 text-lg">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-nike">
        <div className="container-nike">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="heading-nike-md mb-6">Our Values</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              The principles that guide everything we do
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-12">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="text-center"
              >
                <div className="w-20 h-20 bg-black rounded-full flex items-center justify-center mx-auto mb-6">
                  <value.icon className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-2xl font-bold mb-4">{value.title}</h3>
                <p className="text-gray-600 text-lg leading-relaxed">{value.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-nike bg-gray-50">
        <div className="container-nike text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="heading-nike-md mb-8">Ready to Start Creating?</h2>
            <p className="text-xl text-gray-600 mb-12 max-w-2xl mx-auto">
              Join thousands of creators and businesses using PODVault
            </p>
            <Link href="/register">
              <button className="btn-nike text-lg px-12 py-5">
                Get Started Free
              </button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
