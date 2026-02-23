'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Minus, Plus, X, ArrowRight, ShoppingBag } from 'lucide-react';
import { useEffect } from 'react';
import { useCartStore } from '@/lib/store/cartStore';

export default function CartPage() {
  const { items, totalPrice, fetchCart, updateQuantity, removeFromCart } = useCartStore();

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  const subtotal = totalPrice;
  const shipping = subtotal > 50 || subtotal === 0 ? 0 : 8.99;
  const total = subtotal + shipping;

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-white flex items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center max-w-md"
        >
          <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShoppingBag className="w-10 h-10 text-gray-400" />
          </div>
          <h1 className="text-4xl font-bold mb-4">Your Cart is Empty</h1>
          <p className="text-gray-600 mb-8">Start adding products to your cart</p>
          <Link href="/products">
            <button className="btn-nike">
              Shop Now
            </button>
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <div className="container-nike py-12 lg:py-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="heading-nike-lg mb-12">YOUR CART</h1>

          <div className="grid lg:grid-cols-3 gap-12">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-6">
              {items.map((item, index) => {
                const productId = item.product?._id || item.product?.id;
                const productName = item.product?.name || 'Unknown Product';
                const itemPrice = item.price || 0;
                const itemImage = item.design?.previewImage || 
                                 item.product?.images?.[0]?.url || 
                                 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=400&auto=format&fit=crop';

                return (
                  <motion.div
                    key={item._id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="flex gap-6 pb-6 border-b border-gray-200"
                  >
                    <div className="relative w-32 h-32 flex-shrink-0 overflow-hidden bg-gray-50 rounded-xl">
                      <Image
                        src={itemImage}
                        alt={productName}
                        fill
                        className="object-contain p-2"
                      />
                      {item.design && (
                        <div className="absolute top-2 left-2 px-2 py-0.5 bg-black text-white text-[8px] font-bold rounded uppercase tracking-widest">
                          Custom
                        </div>
                      )}
                    </div>

                    <div className="flex-1">
                      <div className="flex justify-between mb-2">
                        <div>
                          <h3 className="font-bold text-lg uppercase tracking-tight">{productName}</h3>
                          {item.design?.name && (
                            <p className="text-electric-blue text-xs font-bold uppercase tracking-widest mt-1">
                              Design: {item.design.name}
                            </p>
                          )}
                          <p className="text-gray-400 text-xs mt-1 uppercase tracking-widest">
                            SKU: {productId?.toString().slice(-6)}
                          </p>
                        </div>
                        <button
                          onClick={() => removeFromCart(item._id!)}
                          className="text-gray-400 hover:text-black transition-colors"
                        >
                          <X size={20} />
                        </button>
                      </div>

                      <div className="flex items-center justify-between mt-4">
                        <div className="flex items-center gap-4 bg-gray-100 rounded-full px-4 py-2">
                          <button
                            onClick={() => updateQuantity(item._id!, Math.max(1, item.quantity - 1))}
                            className="hover:text-gray-600 transition-colors"
                          >
                            <Minus size={16} />
                          </button>
                          <span className="font-bold w-8 text-center tabular-nums">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item._id!, item.quantity + 1)}
                            className="hover:text-gray-600 transition-colors"
                          >
                            <Plus size={16} />
                          </button>
                        </div>
                        <p className="font-bold text-lg">${(itemPrice * item.quantity).toFixed(2)}</p>
                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Order Summary */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:sticky lg:top-24 h-fit"
            >
              <div className="bg-gray-50 p-8 rounded-lg">
                <h2 className="text-2xl font-bold mb-6">Summary</h2>
                
                <div className="space-y-4 mb-6">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="font-bold">${subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Shipping</span>
                    <span className="font-bold">{shipping === 0 ? 'FREE' : `$${shipping.toFixed(2)}`}</span>
                  </div>
                  {shipping > 0 && (
                    <p className="text-sm text-gray-600">
                      Add ${(50 - subtotal).toFixed(2)} more for free shipping
                    </p>
                  )}
                  <div className="divider-nike my-4" />
                  <div className="flex justify-between text-xl">
                    <span className="font-bold">Total</span>
                    <span className="font-bold">${total.toFixed(2)}</span>
                  </div>
                </div>

                <Link href="/checkout">
                  <button className="btn-nike w-full mb-4">
                    Checkout
                    <ArrowRight className="inline ml-2" size={20} />
                  </button>
                </Link>

                <Link href="/products">
                  <button className="btn-nike-outline w-full">
                    Continue Shopping
                  </button>
                </Link>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
