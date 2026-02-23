import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Link from "next/link";

const inter = Inter({ 
  subsets: ["latin"], 
  variable: "--font-inter",
  display: 'swap',
});

export const metadata: Metadata = {
  title: "PODVault | Premium Custom Print-on-Demand",
  description: "Create and sell high-quality custom apparel and accessories. Professional print-on-demand services with no minimums.",
  icons: {
    icon: '/icon.svg',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} scroll-smooth`}>
      <body className="min-h-screen bg-white text-gray-900 font-sans antialiased">
        <Navbar />

        {/* Main Content */}
        <main>
          {children}
        </main>

        {/* Nike-Style Footer */}
        <footer className="bg-black text-white">
          <div className="container-nike py-16">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
              {/* Column 1 */}
              <div>
                <h3 className="font-bold mb-6 text-sm tracking-wider">SHOP</h3>
                <ul className="space-y-4 text-sm text-gray-400">
                  <li><Link href="/products" className="hover:text-white transition-colors">All Products</Link></li>
                  <li><Link href="/products?category=apparel" className="hover:text-white transition-colors">Apparel</Link></li>
                  <li><Link href="/products?category=accessories" className="hover:text-white transition-colors">Accessories</Link></li>
                  <li><Link href="/products?category=home" className="hover:text-white transition-colors">Home & Living</Link></li>
                </ul>
              </div>

              {/* Column 2 */}
              <div>
                <h3 className="font-bold mb-6 text-sm tracking-wider">COMPANY</h3>
                <ul className="space-y-4 text-sm text-gray-400">
                  <li><Link href="/about" className="hover:text-white transition-colors">About Us</Link></li>
                  <li><Link href="/contact" className="hover:text-white transition-colors">Contact</Link></li>
                  <li><Link href="/careers" className="hover:text-white transition-colors">Careers</Link></li>
                  <li><Link href="/sustainability" className="hover:text-white transition-colors">Sustainability</Link></li>
                </ul>
              </div>

              {/* Column 3 */}
              <div>
                <h3 className="font-bold mb-6 text-sm tracking-wider">SUPPORT</h3>
                <ul className="space-y-4 text-sm text-gray-400">
                  <li><Link href="/faq" className="hover:text-white transition-colors">FAQ</Link></li>
                  <li><Link href="/shipping" className="hover:text-white transition-colors">Shipping Info</Link></li>
                  <li><Link href="/returns" className="hover:text-white transition-colors">Returns</Link></li>
                  <li><Link href="/size-guide" className="hover:text-white transition-colors">Size Guide</Link></li>
                </ul>
              </div>

              {/* Column 4 */}
              <div>
                <h3 className="font-bold mb-6 text-sm tracking-wider">ACCOUNT</h3>
                <ul className="space-y-4 text-sm text-gray-400">
                  <li><Link href="/dashboard/designs" className="hover:text-white transition-colors">My Designs</Link></li>
                  <li><Link href="/dashboard/orders" className="hover:text-white transition-colors">My Orders</Link></li>
                  <li><Link href="/login" className="hover:text-white transition-colors">Sign In</Link></li>
                  <li><Link href="/register" className="hover:text-white transition-colors">Create Account</Link></li>
                </ul>
              </div>
            </div>

            {/* Bottom Bar */}
            <div className="pt-8 border-t border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
                  <span className="font-black text-black">P</span>
                </div>
                <span className="text-sm text-gray-400">© 2024 PODVault. All rights reserved.</span>
              </div>
              <div className="flex gap-8 text-sm text-gray-400">
                <Link href="/privacy" className="hover:text-white transition-colors">Privacy</Link>
                <Link href="/terms" className="hover:text-white transition-colors">Terms</Link>
                <Link href="/cookies" className="hover:text-white transition-colors">Cookies</Link>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
