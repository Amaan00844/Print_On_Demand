"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useCartStore } from '@/lib/store/cartStore';
import { useAuthStore } from '@/lib/store/authStore';
import apiClient from '@/lib/api/client';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';
import { 
  ShieldCheck, 
  ArrowLeft, 
  Lock, 
  Globe, 
  CreditCard,
  Truck,
  Sparkles,
  ChevronRight,
  Zap,
  Cpu,
  MapPin,
  ShoppingBag
} from 'lucide-react';
import Link from 'next/link';

export default function CheckoutPage() {
  const router = useRouter();
  const { items, totalPrice } = useCartStore();
  const { user } = useAuthStore();
  
  const [shippingAddress, setShippingAddress] = useState({
    street: '',
    city: '',
    state: '',
    zip: '',
    country: 'United States'
  });

  const [loading, setLoading] = useState(false);

  const handlePlaceOrder = async () => {
    if (!user) {
      router.push('/login?redirect=/checkout');
      return;
    }
    if (!shippingAddress.street || !shippingAddress.city || !shippingAddress.zip) {
      alert('Please fill in all shipping details');
      return;
    }

    setLoading(true);
    try {
      const { data } = await apiClient.post('/orders', {
        orderItems: items.map(item => ({
          product: item.product?._id || item.product,
          quantity: item.quantity,
          price: item.price,
          design: item.design?._id || item.design
        })),
        shippingAddress,
        paymentMethod: 'CreditCard',
        itemsPrice: totalPrice,
        shippingPrice: 0,
        taxPrice: totalPrice * 0.1,
        totalPrice: totalPrice * 1.1
      });
      router.push(`/order/success`);
    } catch (err) {
      console.error(err);
      alert('Failed to place order. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center pt-20">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4">Your cart is empty</h2>
          <Link href="/products">
            <Button className="btn-nike">Browse Products</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pt-20 pb-40">
      <div className="container-nike">
        <div className="mb-12">
          <Link href="/cart" className="inline-flex items-center gap-2 text-sm font-medium text-gray-500 hover:text-black transition-colors mb-8">
            <ArrowLeft size={16} /> Back to Cart
          </Link>
          <h1 className="text-5xl lg:text-7xl font-black uppercase tracking-tighter mb-4">Checkout</h1>
          <div className="flex items-center gap-2 text-sm text-gray-500 font-medium">
            <Lock size={14} /> <span>Secure SSL Encrypted Connection</span>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-16 items-start">
          {/* Main Content */}
          <div className="lg:col-span-7 space-y-12">
            {/* Shipping Section */}
            <section className="space-y-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                  <MapPin size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold uppercase tracking-tight">Delivery Address</h3>
                  <p className="text-sm text-gray-500">Enter your shipping information</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-8 bg-gray-50 rounded-2xl">
                <div className="md:col-span-2 space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-2">Street Address</label>
                  <input
                    type="text"
                    placeholder="Enter your street address"
                    className="w-full h-14 bg-white border border-gray-200 rounded-xl px-6 outline-none focus:ring-2 focus:ring-black/5 transition-all text-sm font-medium"
                    value={shippingAddress.street}
                    onChange={(e) => setShippingAddress({...shippingAddress, street: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-2">City</label>
                  <input
                    type="text"
                    placeholder="City"
                    className="w-full h-14 bg-white border border-gray-200 rounded-xl px-6 outline-none focus:ring-2 focus:ring-black/5 transition-all text-sm font-medium"
                    value={shippingAddress.city}
                    onChange={(e) => setShippingAddress({...shippingAddress, city: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-2">Zip Code</label>
                  <input
                    type="text"
                    placeholder="12345"
                    className="w-full h-14 bg-white border border-gray-200 rounded-xl px-6 outline-none focus:ring-2 focus:ring-black/5 transition-all text-sm font-medium"
                    value={shippingAddress.zip}
                    onChange={(e) => setShippingAddress({...shippingAddress, zip: e.target.value})}
                  />
                </div>
              </div>
            </section>

            {/* Payment Section */}
            <section className="space-y-8">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center">
                  <CreditCard size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold uppercase tracking-tight">Payment Method</h3>
                  <p className="text-sm text-gray-500">Secure payment gateway</p>
                </div>
              </div>
              
              <div className="p-8 border-2 border-black rounded-2xl flex items-center justify-between group cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-8 bg-gray-900 rounded flex items-center justify-center">
                    <Zap size={16} className="text-white" />
                  </div>
                  <span className="font-bold uppercase tracking-tight text-sm">Credit / Debit Card</span>
                </div>
                <div className="w-6 h-6 rounded-full border-4 border-black bg-black" />
              </div>
              
              <p className="text-[10px] text-gray-400 text-center font-medium uppercase tracking-widest">
                All transactions are secure and encrypted.
              </p>
            </section>
          </div>

          {/* Sidebar Summary */}
          <div className="lg:col-span-5">
            <div className="p-8 lg:p-10 bg-gray-50 rounded-3xl sticky top-32">
              <h2 className="text-2xl font-black uppercase tracking-tighter mb-8 flex items-center gap-3">
                <ShoppingBag size={24} /> Order Summary
              </h2>
              
              <div className="space-y-6 mb-10 max-h-[350px] overflow-y-auto pr-2 scrollbar-none">
                {items.map((item) => (
                  <div key={item._id} className="flex gap-4 group">
                    <div className="relative w-20 h-20 bg-white rounded-xl overflow-hidden p-2 border border-gray-200">
                      <img src={item.design?.previewImage || item.product?.images?.[0]?.url} alt="" className="w-full h-full object-contain" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="text-sm font-bold uppercase tracking-tight truncate mb-1">{item.product?.name}</h4>
                      <p className="text-xs text-gray-400 font-medium">{item.quantity} x ${item.price.toFixed(2)}</p>
                      {item.design && (
                        <span className="inline-block mt-1 text-[8px] font-black uppercase tracking-widest bg-black text-white px-2 py-0.5 rounded">Custom</span>
                      )}
                    </div>
                    <p className="font-bold text-sm tabular-nums">${(item.price * item.quantity).toFixed(2)}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-4 pt-6 border-t border-gray-200 text-sm font-medium">
                <div className="flex justify-between text-gray-500">
                  <span>Subtotal</span>
                  <span className="text-black font-bold">${totalPrice.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>Shipping</span>
                  <span className="text-black font-bold">Calculated at next step</span>
                </div>
                <div className="flex justify-between text-gray-500">
                  <span>Estimated Tax</span>
                  <span className="text-black font-bold">${(totalPrice * 0.1).toFixed(2)}</span>
                </div>
                
                <div className="pt-6 mt-6 border-t border-gray-200">
                  <div className="flex justify-between items-end mb-8">
                    <span className="text-lg font-black uppercase tracking-tighter">Total</span>
                    <span className="text-4xl font-black tracking-tighter tabular-nums">${(totalPrice * 1.1).toFixed(2)}</span>
                  </div>

                  <Button 
                    onClick={handlePlaceOrder}
                    disabled={loading}
                    className="btn-nike w-full h-16 text-lg"
                  >
                    {loading ? 'Processing...' : 'Complete Payment'}
                  </Button>
                </div>
              </div>
              
              <div className="mt-8 flex items-center justify-center gap-4 text-gray-400">
                <ShieldCheck size={18} />
                <p className="text-[10px] font-black uppercase tracking-widest">Quality Guarantee</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
