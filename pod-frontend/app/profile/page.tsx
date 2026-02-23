"use client";

import { useAuthStore } from "@/lib/store/authStore";
import { motion } from "framer-motion";
import { User, Mail, Shield, LogOut, Package, Heart, Settings } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useRouter } from "next/navigation";

export default function ProfilePage() {
  const { user, logout } = useAuthStore();
  const router = useRouter();

  if (!user) {
    if (typeof window !== "undefined") {
      router.push("/login");
    }
    return null;
  }

  const handleLogout = () => {
    logout();
    router.push("/");
  };

  return (
    <div className="min-h-screen bg-white text-black py-20">
      <div className="container-nike max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-12"
        >
          {/* Header */}
          <div className="flex items-end justify-between border-b border-gray-100 pb-8">
            <div>
              <h1 className="heading-nike-xl mb-2">MY ACCOUNT</h1>
              <p className="text-gray-500 font-medium uppercase tracking-widest text-xs">
                Profile Settings & Identity
              </p>
            </div>
            <Button
              onClick={handleLogout}
              variant="outline"
              className="border-black hover:bg-black hover:text-white rounded-full px-8"
            >
              Sign Out
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Sidebar / Quick Links */}
            <div className="space-y-4">
              <nav className="flex flex-col gap-2">
                <button className="flex items-center gap-4 p-4 bg-gray-50 rounded-2xl text-left font-black text-[10px] uppercase tracking-widest transition-all">
                  <User size={18} /> Personal Info
                </button>
                <button 
                  onClick={() => router.push('/dashboard/orders')}
                  className="flex items-center gap-4 p-4 hover:bg-gray-50 rounded-2xl text-left font-black text-[10px] uppercase tracking-widest transition-all text-gray-400 hover:text-black"
                >
                  <Package size={18} /> Order History
                </button>
                <button className="flex items-center gap-4 p-4 hover:bg-gray-50 rounded-2xl text-left font-black text-[10px] uppercase tracking-widest transition-all text-gray-400 hover:text-black">
                  <Heart size={18} /> Wishlist
                </button>
                <button className="flex items-center gap-4 p-4 hover:bg-gray-50 rounded-2xl text-left font-black text-[10px] uppercase tracking-widest transition-all text-gray-400 hover:text-black">
                  <Settings size={18} /> Preferences
                </button>
              </nav>
            </div>

            {/* Main Content */}
            <div className="md:col-span-2 space-y-8">
              <section className="bg-gray-50 rounded-[2rem] p-10 space-y-8">
                <div className="flex items-center gap-6">
                  <div className="w-20 h-20 bg-black rounded-3xl flex items-center justify-center text-white text-2xl font-black">
                    {user.firstName[0]}{user.lastName[0]}
                  </div>
                  <div>
                    <h2 className="text-2xl font-black uppercase tracking-tight">
                      {user.firstName} {user.lastName}
                    </h2>
                    <p className="text-gray-500 font-medium">{user.role.toUpperCase()} NODE</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 pt-8 border-t border-gray-200">
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Email Address</label>
                    <div className="flex items-center gap-3 text-sm font-bold">
                      <Mail size={16} className="text-gray-400" />
                      {user.email}
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Account Status</label>
                    <div className="flex items-center gap-3 text-sm font-bold">
                      <Shield size={16} className="text-emerald-500" />
                      Verified Identity
                    </div>
                  </div>
                </div>
              </section>

              <div className="p-10 border border-gray-100 rounded-[2rem] bg-white">
                <h3 className="text-sm font-black uppercase tracking-widest mb-4">Security</h3>
                <p className="text-gray-500 text-xs mb-6 leading-relaxed">
                  Your identity is protected by Vault Protocol. To change your secure credentials or 
                  multi-factor authentication settings, please initiate a security request.
                </p>
                <Button variant="outline" className="rounded-full px-8 text-xs font-bold uppercase tracking-widest">
                  Manage Credentials
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
