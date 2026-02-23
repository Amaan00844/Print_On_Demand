'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import apiClient from '@/lib/api/client';
import { useSearchParams } from 'next/navigation';

import { Suspense } from 'react';

function ProductsContent() {
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get('category');
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    if (initialCategory) {
      const formattedCategory = initialCategory.charAt(0).toUpperCase() + initialCategory.slice(1);
      // Map 'home' to 'Home & Living' if that's what's in the DB, but we seeded 'Home Decor'
      if (formattedCategory === 'Home' || formattedCategory === 'Home-living') {
        setSelectedCategory('Home Decor');
      } else {
        setSelectedCategory(formattedCategory);
      }
    }
  }, [initialCategory]);

  const [maxPrice, setMaxPrice] = useState(200);
  const categories = ['All', 'Apparel', 'Accessories', 'Headwear', 'Home Decor', 'Drinkware', 'Stationery', 'Office', 'Kitchen', 'Pet', 'Lifestyle', 'Novelty', 'Books'];

  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await apiClient.get('/products?limit=150');
        const productsData = Array.isArray(data) ? data : data.products || data.data || [];
        setProducts(productsData);
      } catch (err) {
        console.error('Failed to fetch products:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const filteredProducts = products.filter(product => {
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesPrice = product.basePrice <= maxPrice;
    return matchesCategory && matchesSearch && matchesPrice;
  });

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Banner */}
      <div className="relative h-[40vh] overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=2000&auto=format&fit=crop"
          alt="Shop"
          fill
          className="object-cover"
        />
        <div className="absolute inset-0 bg-black/40" />
        <div className="relative h-full flex items-center justify-center text-center px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="heading-nike-xl text-white mb-4">SHOP ALL</h1>
            <p className="text-xl text-white/90 font-light">Premium products ready for your custom designs</p>
          </motion.div>
        </div>
      </div>

      {/* Filters Bar */}
      <div className="sticky top-16 z-40 bg-white border-b border-gray-200">
        <div className="container-nike py-4">
          <div className="flex items-center justify-between gap-4">
            {/* Category Pills */}
            <div className="flex items-center gap-3 overflow-x-auto pb-2 lg:pb-0 scrollbar-hide lg:flex-wrap">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-6 py-2 rounded-full font-medium transition-all whitespace-nowrap text-sm ${
                    selectedCategory === category
                      ? 'bg-black text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Mobile Filter Button */}
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="lg:hidden flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-full"
            >
              <SlidersHorizontal size={18} />
              <span>Filters</span>
            </button>

            {/* Price Range & Search Container */}
            <div className="flex items-center gap-6">
              <div className="hidden md:flex flex-col gap-1 w-48">
                <div className="flex justify-between text-[10px] font-bold uppercase tracking-widest text-gray-400">
                  <span>Price Range</span>
                  <span>Max: ${maxPrice}</span>
                </div>
                <input 
                  type="range" 
                  min="0" 
                  max="100" 
                  step="5"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(parseInt(e.target.value))}
                  className="w-full accent-black h-1 bg-gray-100 rounded-lg appearance-none cursor-pointer"
                />
              </div>

              <div className="relative group">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-black transition-colors" size={20} />
                <input
                  type="text"
                  placeholder="Search products..."
                  className="w-full lg:w-80 h-12 bg-gray-100 rounded-full pl-12 pr-6 outline-none focus:bg-white focus:ring-2 focus:ring-black/5 transition-all font-medium"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <select className="px-4 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-black">
                <option>Featured</option>
                <option>Price: Low to High</option>
                <option>Price: High to Low</option>
                <option>Newest</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Filters Overlay */}
      {showFilters && (
        <div className="fixed inset-0 bg-black/50 z-50 lg:hidden" onClick={() => setShowFilters(false)}>
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: 0 }}
            exit={{ x: '-100%' }}
            className="absolute left-0 top-0 bottom-0 w-80 bg-white p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Filters</h2>
              <button onClick={() => setShowFilters(false)}>
                <X size={24} />
              </button>
            </div>
            <div className="space-y-3">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => {
                    setSelectedCategory(category);
                    setShowFilters(false);
                  }}
                  className={`w-full text-left px-4 py-3 rounded-lg font-medium transition-colors ${
                    selectedCategory === category
                      ? 'bg-black text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </motion.div>
        </div>
      )}

      {/* Products Grid */}
      <div className="container-nike py-12">
        <div className="mb-8">
          <p className="text-gray-600">
            Showing <span className="font-bold text-black">{filteredProducts.length}</span> products
          </p>
        </div>

        {filteredProducts.length === 0 ? (
          <div className="text-center py-20">
            <h3 className="text-3xl font-bold mb-2">No Products Found</h3>
            <p className="text-gray-600">Try adjusting your search or filters</p>
          </div>
        ) : (
          <div className="product-grid-nike">
            {filteredProducts.map((product, index) => {
              const productId = product._id || product.id;
              const productImage = product.images?.[0]?.url || product.image || 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop';
              const productPrice = product.basePrice || product.price || 0;

              return (
                <motion.div
                  key={productId}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <Link href={`/products/${productId}`} className="group block">
                    <div className="relative aspect-square overflow-hidden mb-4 hover-zoom">
                      <Image
                        src={productImage}
                        alt={product.name}
                        fill
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300" />
                      
                      {/* Quick Add Button */}
                      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20">
                        <Link href={`/editor/${productId}`}>
                          <button className="bg-white text-black px-6 py-3 rounded-full font-bold hover:bg-gray-100 transition-colors">
                            Customize
                          </button>
                        </Link>
                      </div>
                    </div>
                    <div className="space-y-1">
                      <p className="text-sm text-gray-600">{product.category}</p>
                      <h3 className="font-bold text-lg group-hover:underline">{product.name}</h3>
                      <p className="font-bold">${productPrice.toFixed(2)}</p>
                    </div>
                  </Link>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-white" />}>
      <ProductsContent />
    </Suspense>
  );
}
