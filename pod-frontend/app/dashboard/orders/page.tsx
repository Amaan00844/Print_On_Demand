'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import apiClient from '@/lib/api/client';
import { useAuthStore } from '@/lib/store/authStore';
import { 
  Package, 
  ChevronRight, 
  Calendar, 
  CreditCard, 
  Truck, 
  AlertCircle,
  ShoppingBag,
  ArrowRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import Image from 'next/image';

interface OrderItem {
  _id: string;
  product: {
    _id: string;
    name: string;
    images: { url: string }[];
  } | null;
  design: {
    _id: string;
    previewImage: string;
  } | null;
  quantity: number;
  price: number;
}

interface Order {
  _id: string;
  createdAt: string;
  totalPrice: number;
  isPaid: boolean;
  isDelivered: boolean;
  status: string;
  items: OrderItem[];
}

export default function OrderHistoryPage() {
  const { user } = useAuthStore();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const { data } = await apiClient.get('/orders/myorders');
        setOrders(data);
      } catch (err: any) {
        console.error('Failed to fetch orders:', err);
        setError('Failed to load your order history. Please try again later.');
      } finally {
        setLoading(false);
      }
    };

    if (user) fetchOrders();
  }, [user]);

  if (loading) {
    return (
      <div className="min-h-screen bg-white pt-32 pb-40">
        <div className="container-nike">
          <div className="max-w-4xl mx-auto space-y-8">
            <div className="h-12 w-64 bg-gray-100 animate-pulse rounded-lg" />
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-48 w-full bg-gray-50 animate-pulse rounded-3xl" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="min-h-screen bg-white pt-32 pb-40">
        <div className="container-nike">
          <div className="max-w-2xl mx-auto text-center">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-8">
              <Package size={40} className="text-gray-400" />
            </div>
            <h1 className="text-4xl font-black uppercase tracking-tighter mb-4">No Orders Yet</h1>
            <p className="text-gray-500 mb-12">When you place an order, it will appear here. Start creating your custom designs today!</p>
            <Link href="/products">
              <Button className="btn-nike h-16 px-12 text-lg">
                Explore Products
                <ArrowRight className="ml-2" size={20} />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white pt-32 pb-40">
      <div className="container-nike">
        <div className="max-w-5xl mx-auto">
          <div className="mb-12">
            <h1 className="text-5xl lg:text-7xl font-black uppercase tracking-tighter mb-4">Order History</h1>
            <p className="text-gray-500 font-medium">Track your recent orders and manage your account.</p>
          </div>

          <div className="space-y-8">
            {orders.map((order, index) => (
              <motion.div
                key={order._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="group bg-white border border-gray-100 hover:border-black transition-all rounded-[2.5rem] overflow-hidden p-8 lg:p-12 shadow-sm hover:shadow-xl"
              >
                <div className="flex flex-col lg:flex-row gap-12">
                  {/* Order Meta */}
                  <div className="lg:w-1/3 border-b lg:border-b-0 lg:border-r border-gray-100 pb-8 lg:pb-0 lg:pr-12">
                    <div className="flex items-center gap-4 mb-6">
                      <div className={`w-3 h-3 rounded-full ${order.isPaid ? 'bg-green-500' : 'bg-amber-500'}`} />
                      <span className="text-[11px] font-black uppercase tracking-widest text-gray-400">
                        {order.isPaid ? 'Payment Confirmed' : 'Payment Pending'}
                      </span>
                    </div>
                    
                    <div className="space-y-6">
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">Order Number</p>
                        <p className="font-bold text-sm truncate">#{order._id.substring(order._id.length - 12).toUpperCase()}</p>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center">
                          <Calendar size={18} className="text-gray-400" />
                        </div>
                        <div>
                          <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-0.5">Date Placed</p>
                          <p className="font-bold text-sm">{new Date(order.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center">
                          <CreditCard size={18} className="text-gray-400" />
                        </div>
                        <div>
                          <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 mb-0.5">Total Amount</p>
                          <p className="font-black text-2xl tracking-tighter">${order.totalPrice.toFixed(2)}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Order Items Preview */}
                  <div className="flex-1 lg:pl-12">
                    <div className="flex items-center justify-between mb-8">
                       <h3 className="text-xl font-bold uppercase tracking-tight">Purchase Manifest</h3>
                       <div className={`px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest ${
                         order.isDelivered ? 'bg-black text-white' : 'bg-gray-100 text-gray-600'
                       }`}>
                         {order.isDelivered ? 'Delivered' : 'Processing'}
                       </div>
                    </div>

                    <div className="space-y-6 mb-10 overflow-hidden">
                      {order.items.slice(0, 3).map((item) => (
                        <div key={item._id} className="flex items-center gap-6">
                          <div className="relative w-20 h-20 bg-gray-50 rounded-2xl overflow-hidden p-3 border border-gray-100 group-hover:scale-105 transition-transform duration-500">
                             <Image 
                               src={item.design?.previewImage || item.product?.images?.[0]?.url || '/placeholder.png'} 
                               alt={item.product?.name || 'Product'}
                               fill
                               className="object-contain"
                             />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="text-sm font-black uppercase tracking-tight truncate mb-1">
                              {item.product?.name || 'Custom Creation'}
                            </h4>
                            <p className="text-xs text-gray-500 font-medium">
                              Qty: {item.quantity} • ${item.price.toFixed(2)} ea
                            </p>
                          </div>
                        </div>
                      ))}
                      {order.items.length > 3 && (
                        <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mt-4">
                          + {order.items.length - 3} more items
                        </p>
                      )}
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4">
                      <Link href={`/order/${order._id}`} className="flex-1">
                        <Button className="btn-nike w-full py-6 text-xs font-black uppercase tracking-[0.2em] shadow-xl group/btn">
                          View Details
                          <ChevronRight className="ml-2 group-hover/btn:translate-x-1 transition-transform" size={16} />
                        </Button>
                      </Link>
                      <button className="flex-1 border-2 border-black rounded-full font-black text-xs uppercase tracking-[0.2em] hover:bg-black hover:text-white transition-all py-6">
                        Track Delivery
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-20 text-center">
             <p className="text-sm text-gray-400 font-medium mb-6">Need help with an order?</p>
             <Link href="/contact" className="text-black font-black uppercase tracking-widest text-xs underline underline-offset-8 hover:text-gray-500 transition-colors">
               Contact Support Protocol
             </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
