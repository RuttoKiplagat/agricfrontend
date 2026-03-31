import { defineStore } from 'pinia';
import axios from 'axios';

export const useCartStore = defineStore('cart', {
  state: () => ({
    items: []
  }),

  actions: {
    async fetchCart() {
      const res = await axios.get('/api/cart');
      this.items = res.data;
    },

    async addToCart(product) {
      await axios.post('/api/cart', {
        product_id: product.id,
        quantity: 1
      });

      await this.fetchCart();
    },

    async updateQuantity(id, quantity) {
      await axios.put(`/api/cart/${id}`, { quantity });
      await this.fetchCart();
    },

    async removeFromCart(id) {
      await axios.delete(`/api/cart/${id}`);
      await this.fetchCart();
    }
  },

  getters: {
    totalPrice: (state) =>
      state.items.reduce(
        (total, item) => total + item.quantity * item.product.price,
        0
      ),

    itemCount: (state) =>
      state.items.reduce((count, item) => count + item.quantity, 0)
  }
});