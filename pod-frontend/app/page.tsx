'use client';

import { motion, useScroll, useTransform, useSpring } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Sparkles, Truck, Shield } from 'lucide-react';
import { useState, useEffect, useRef } from 'react';
import apiClient from '@/lib/api/client';

export default function HomePage() {
  const [featuredProduct, setFeaturedProduct] = useState<any>(null);
  const [products, setProducts] = useState<any[]>([]);
  
  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        const { data } = await apiClient.get('/products');
        const productsData = Array.isArray(data) ? data : data.products || data.data || [];
        setProducts(productsData.slice(0, 4));
        if (productsData.length > 0) {
          setFeaturedProduct(productsData[0]);
        }
      } catch (err) {
        console.error('Failed to fetch home data:', err);
      }
    };
    fetchHomeData();
  }, []);

  const { scrollYProgress: pageProgress } = useScroll();
  const smoothProgress = useSpring(pageProgress, { stiffness: 140, damping: 24, restDelta: 0.001 });

  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '45%']);
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 1.12]);
  const textY = useTransform(scrollYProgress, [0, 1], ['0%', '28%']);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0]);

  const ctaRef = useRef(null);
  const { scrollYProgress: ctaProgress } = useScroll({
    target: ctaRef,
    offset: ["start end", "end start"]
  });
  const ctaBgY = useTransform(ctaProgress, [0, 1], ['-14%', '14%']);

  return (
    <div className="min-h-screen bg-white">
      {/* Framer Motion Scroll Progress Bar */}
      <motion.div
        style={{ scaleX: smoothProgress, transformOrigin: '0%' }}
        className="fixed top-0 left-0 right-0 h-[3px] bg-black z-50 pointer-events-none"
      />

      {/* Hero Section - Full Width Image */}
      <section ref={heroRef} className="relative h-screen overflow-hidden">
        <motion.div style={{ y, scale: heroScale }} className="absolute inset-0">
          <Image
            src="https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=2000&auto=format&fit=crop"
            alt="Hero"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-black/60" />
        </motion.div>
        
        <motion.div 
          style={{ opacity, y: textY }}
          className="relative h-full flex items-center justify-center text-center px-6"
        >
          <div className="max-w-5xl">
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="heading-nike-xl text-white mb-8"
            >
              CREATE YOUR
              <br />
              LEGACY
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl md:text-2xl text-white/90 mb-12 max-w-3xl mx-auto font-light"
            >
              Design premium custom apparel and accessories. No minimums. No limits.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-wrap gap-4 justify-center"
            >
              <Link href="/products">
                <button className="btn-nike shadow-2xl">
                  Start Creating
                  <ArrowRight className="inline ml-2" size={20} />
                </button>
              </Link>
              <Link href="/about">
                <button className="bg-white/10 backdrop-blur-sm border-2 border-white text-white px-8 py-4 rounded-full font-medium hover:bg-white hover:text-black transition-all duration-300">
                  Learn More
                </button>
              </Link>
            </motion.div>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white"
        >
          <div className="flex flex-col items-center gap-2">
            <span className="text-sm font-light">Scroll to explore</span>
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
              className="w-6 h-10 border-2 border-white rounded-full flex justify-center pt-2"
            >
              <div className="w-1 h-2 bg-white rounded-full" />
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Featured Product - Split Screen */}
      <section className="section-nike">
        <div className="grid lg:grid-cols-2 gap-0">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative h-[400px] lg:h-[600px] hover-zoom"
          >
            <Image
              src="https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=1200&auto=format&fit=crop"
              alt="Custom T-Shirts"
              fill
              className="object-cover"
            />
          </motion.div>
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex items-center justify-center p-12 lg:p-20 bg-gray-50"
          >
            <div className="max-w-lg">
              <span className="badge-nike mb-6">BESTSELLER</span>
              <h2 className="heading-nike-md mb-6">Premium Custom Tees</h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                100% organic cotton. Eco-friendly printing. Designed by you, crafted by us.
              </p>
              <div className="flex items-center gap-4 mb-8">
                <span className="text-4xl font-bold">$24.99</span>
                <span className="text-gray-500 line-through">$34.99</span>
              </div>
              <Link href={featuredProduct ? `/products/${featuredProduct._id || featuredProduct.id}` : '/products'}>
                <button className="btn-nike w-full lg:w-auto">
                  {featuredProduct ? 'Customize Now' : 'Shop All'}
                </button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="section-nike bg-white">
        <div className="container-nike">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="heading-nike-lg mb-6">EXPLORE PRODUCTS</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              From apparel to accessories, create products that represent your brand
            </p>
          </motion.div>

          <div className="product-grid-nike">
            {products.length > 0 ? (
              products.map((product, index) => {
                const productId = product._id || product.id;
                const productImage = product.images?.[0]?.url || product.image || 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop';
                const productPrice = product.basePrice || product.price || 0;

                return (
                  <motion.div
                    key={productId}
                    initial={{ opacity: 0, y: 36 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ delay: index * 0.1, type: 'spring', stiffness: 120, damping: 18 }}
                    whileHover={{ y: -8 }}
                    className="group"
                  >
                    <Link href={`/products/${productId}`}>
                      <div className="relative aspect-square overflow-hidden mb-4 hover-zoom">
                        <Image
                          src={productImage}
                          alt={product.name}
                          fill
                          className="object-cover"
                        />
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                      </div>
                      <div className="space-y-2">
                        <h3 className="font-bold text-lg">{product.name}</h3>
                        <p className="text-gray-600">${productPrice.toFixed(2)}</p>
                      </div>
                    </Link>
                  </motion.div>
                );
              })
            ) : (
              // Fallback skeleton or placeholders
              [0, 1, 2, 3].map((n) => (
                <div key={n} className="aspect-square bg-gray-100 animate-pulse rounded-2xl" />
              ))
            )}
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center mt-12"
          >
            <Link href="/products">
              <button className="btn-nike-outline">
                View All Products
              </button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Features - Full Width */}
      <section className="section-nike bg-black text-white">
        <div className="container-nike">
          <div className="grid md:grid-cols-3 gap-12 lg:gap-20">
            {[
              { icon: Sparkles, title: 'Custom Design Studio', desc: 'Professional tools to bring your vision to life' },
              { icon: Truck, title: 'Fast Worldwide Shipping', desc: 'Delivered to your door in days, not weeks' },
              { icon: Shield, title: 'Quality Guarantee', desc: '100% satisfaction or your money back' },
            ].map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 36 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ delay: index * 0.15, type: 'spring', stiffness: 120, damping: 18 }}
                whileHover={{ y: -6, scale: 1.02 }}
                className="text-center"
              >
                <feature.icon className="w-12 h-12 mx-auto mb-6" />
                <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                <p className="text-gray-400 text-lg">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA - Full Width Image */}
      <section ref={ctaRef} className="relative h-[70vh] overflow-hidden">
        <motion.div style={{ y: ctaBgY }} className="absolute inset-0 scale-110">
          <Image
            src="https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=2000&auto=format&fit=crop"
            alt="CTA"
            fill
            className="object-cover"
          />
        </motion.div>
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative h-full flex items-center justify-center text-center px-6">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl"
          >
            <h2 className="heading-nike-lg text-white mb-8">
              READY TO CREATE?
            </h2>
            <p className="text-2xl text-white/90 mb-12 font-light">
              Join thousands of creators bringing their designs to life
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
