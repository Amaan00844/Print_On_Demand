"use client";

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import apiClient from '@/lib/api/client';
import Canvas from '@/components/editor/Canvas';
import { useCartStore } from '@/lib/store/cartStore';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, 
  Save, 
  ShoppingBag,
  Image as ImageIcon,
  Type,
  Palette,
  Layers,
  Download,
  Undo,
  Redo
} from 'lucide-react';
import Link from 'next/link';
import Image from 'next/image';

export default function EditorPage() {
  const { productId } = useParams();
  const router = useRouter();
  const addToCart = useCartStore((state) => state.addToCart);
  const [product, setProduct] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await apiClient.get(`/products/${productId}`);
        setProduct(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    if (productId) fetchProduct();
  }, [productId]);

  const handleSaveDesign = async (json: any, preview: string) => {
    try {
      console.log('Saving design for product:', productId);
      const { data: design } = await apiClient.post('/designs', {
        product: productId,
        config: json,
        previewImage: preview,
      });
      console.log('Design saved:', design);
      alert('✅ Design saved successfully!');
    } catch (err: any) {
      console.error('Save design error:', err.response?.data || err.message);
      alert(`❌ Failed to save design: ${err.response?.data?.message || err.message}`);
    }
  };

  const handleAddToCart = async (json: any, preview: string) => {
    try {
      console.log('Creating design and adding to cart:', productId);
      const { data: design } = await apiClient.post('/designs', {
        product: productId,
        config: json,
        previewImage: preview,
      });
      
      const designId = design._id || design.id;
      console.log('Design created with ID:', designId);
      
      await addToCart(
        productId as string,
        designId,
        1,
        product?.basePrice || product?.price || 0
      );
      
      alert('✅ Added to cart!');
      router.push('/cart');
    } catch (err: any) {
      console.error('Add to cart error:', err.response?.data || err.message);
      alert(`❌ Failed to add to cart: ${err.response?.data?.message || err.message}`);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-black border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Loading Design Studio...</p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center px-6">
        <div className="text-center max-w-md">
          <h1 className="text-4xl font-bold mb-4">Product Not Found</h1>
          <p className="text-gray-600 mb-8">The product you're looking for doesn't exist.</p>
          <Link href="/products">
            <button className="btn-nike">Browse Products</button>
          </Link>
        </div>
      </div>
    );
  }

  const productImage = product.images?.[0]?.url || 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop';

  return (
    <div className="min-h-screen bg-white">
      {/* Top Bar */}
      <div className="sticky top-0 z-50 bg-white border-b border-gray-200">
        <div className="container-nike h-20 flex items-center justify-between">
          {/* Left */}
          <div className="flex items-center gap-6">
            <Link href={`/products/${productId}`} className="flex items-center gap-2 text-gray-600 hover:text-black transition-colors font-medium">
              <ArrowLeft size={20} />
              Back to Product
            </Link>
            <div className="h-6 w-px bg-gray-300" />
            <div>
              <h1 className="font-bold text-lg">{product.name}</h1>
              <p className="text-sm text-gray-500">Design Studio</p>
            </div>
          </div>

          {/* Right */}
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm text-gray-500">Product Price</p>
              <p className="text-2xl font-bold">${(product.basePrice || product.price || 0).toFixed(2)}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="container-nike py-12">
        <div className="grid lg:grid-cols-12 gap-12">
          {/* Left Sidebar - Product Info */}
          <div className="lg:col-span-3">
            <div className="sticky top-32 space-y-6">
              <div className="bg-gray-50 rounded-2xl p-6 border border-gray-200">
                <h2 className="font-bold text-lg mb-4">Product Details</h2>
                <div className="aspect-square relative mb-4 rounded-xl overflow-hidden bg-white">
                  <Image
                    src={productImage}
                    alt={product.name}
                    fill
                    className="object-contain p-4"
                  />
                </div>
                <h3 className="font-bold mb-2">{product.name}</h3>
                <p className="text-sm text-gray-600 mb-4">{product.description}</p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Category:</span>
                    <span className="font-medium">{product.category}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Price:</span>
                    <span className="font-bold">${(product.basePrice || product.price || 0).toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <div className="bg-black text-white rounded-2xl p-6">
                <h3 className="font-bold mb-3">💡 Design Tips</h3>
                <ul className="text-sm space-y-2 text-white/80">
                  <li>• Upload high-res images (300 DPI)</li>
                  <li>• Keep text bold and readable</li>
                  <li>• Center your design</li>
                  <li>• Preview before ordering</li>
                </ul>
              </div>
            </div>
          </div>

          {/* Center - Canvas */}
          <div className="lg:col-span-9">
            <div className="mb-8">
              <h2 className="text-3xl font-bold mb-2">Customize Your Product</h2>
              <p className="text-gray-600">Upload images, add text, and create your perfect design</p>
            </div>

            <Canvas 
              productImage={productImage}
              onSave={handleSaveDesign}
              onAddToCart={handleAddToCart}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
