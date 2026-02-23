import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import apiClient from '../api/client';

interface CartItem {
  _id?: string;
  product: any;
  design?: any;
  quantity: number;
  price: number;
}

interface CartState {
  items: CartItem[];
  totalPrice: number;
  fetchCart: () => Promise<void>;
  addToCart: (productId: string, designId?: string, quantity?: number, price?: number) => Promise<void>;
  updateQuantity: (itemId: string, quantity: number) => Promise<void>;
  removeFromCart: (itemId: string) => Promise<void>;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      totalPrice: 0,

      fetchCart: async () => {
        try {
          const { data } = await apiClient.get('/cart');
          set({ items: data.items, totalPrice: data.totalPrice });
        } catch (error) {
          console.error('Error fetching cart:', error);
        }
      },

      addToCart: async (productId: string, designId?: string, quantity: number = 1, price: number = 0) => {
        try {
          const { data } = await apiClient.post('/cart', { productId, designId, quantity, price });
          set({ items: data.items, totalPrice: data.totalPrice });
        } catch (error) {
          console.error('Error adding to cart:', error);
        }
      },

      updateQuantity: async (itemId: string, quantity: number) => {
        try {
          const { data } = await apiClient.patch(`/cart/${itemId}`, { quantity });
          set({ items: data.items, totalPrice: data.totalPrice });
        } catch (error) {
          console.error('Error updating quantity:', error);
        }
      },

      removeFromCart: async (itemId: string) => {
        try {
          const { data } = await apiClient.delete(`/cart/${itemId}`);
          set({ items: data.items, totalPrice: data.totalPrice });
        } catch (error) {
          console.error('Error removing from cart:', error);
        }
      },
    }),
    {
      name: 'cart-storage',
    }
  )
);
