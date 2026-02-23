'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import apiClient from '@/lib/api/client';
import { useAuthStore } from '@/lib/store/authStore';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight, Lock, Mail, Shield, Zap } from 'lucide-react';
import { Button } from '@/components/ui/button';

export default function LoginPage() {
  const router = useRouter();
  const setAuth = useAuthStore((state) => state.setAuth);
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const { data } = await apiClient.post('/auth/login', formData);
      setAuth(data.user, data.token);
      router.push('/');
    } catch (err: any) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white pt-20">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="max-w-md w-full mx-6"
      >
        <div className="text-center mb-10">
          <Link href="/" className="inline-block mb-8">
            <div className="w-12 h-12 bg-black rounded flex items-center justify-center text-white mx-auto">
              <span className="font-black text-2xl">P</span>
            </div>
          </Link>
          <h1 className="text-4xl font-black uppercase tracking-tighter mb-4">Welcome Back</h1>
          <p className="text-gray-500 font-medium px-4">Enter your credentials to access your personal design studio.</p>
        </div>
        
        {error && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-red-50 text-red-600 p-4 rounded-xl mb-8 text-sm font-bold text-center border border-red-100"
          >
            {error}
          </motion.div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Email Address</label>
            <div className="relative">
               <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
               <input
                 type="email"
                 required
                 placeholder="your@email.com"
                 value={formData.email}
                 onChange={(e) => setFormData({...formData, email: e.target.value})}
                 className="w-full h-14 bg-gray-50 border border-gray-200 rounded-xl px-12 text-sm font-medium outline-none focus:ring-2 focus:ring-black/5 transition-all"
               />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-[10px] font-black uppercase tracking-widest text-gray-400 ml-1">Password</label>
            <div className="relative">
               <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
               <input
                 type="password"
                 required
                 placeholder="••••••••"
                 value={formData.password}
                 onChange={(e) => setFormData({...formData, password: e.target.value})}
                 className="w-full h-14 bg-gray-50 border border-gray-200 rounded-xl px-12 text-sm font-medium outline-none focus:ring-2 focus:ring-black/5 transition-all"
               />
            </div>
          </div>

          <Button
            type="submit"
            disabled={loading}
            className="btn-nike w-full h-14 text-sm font-black uppercase tracking-[0.2em] transform active:scale-95 transition-all"
          >
            {loading ? 'Signing In...' : 'Sign In'}
            <ArrowRight size={18} className="ml-2" />
          </Button>
        </form>

        <div className="mt-12 text-center pt-8 border-t border-gray-100">
          <p className="text-sm font-medium text-gray-500">
            Not a member yet?{' '}
            <Link href="/register" className="text-black font-black underline underline-offset-4 hover:opacity-70 transition-opacity">
              Join Us.
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
