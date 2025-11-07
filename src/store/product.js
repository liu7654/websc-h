import { defineStore } from 'pinia';
import { getProductList, updateProduct, createProduct, toggleProductStatus } from '@/api/product';

export const useProductStore = defineStore('product', {
  state: () => ({
    list: [],
    loading: false
  }),
  actions: {
    async fetchProducts(params) {
      this.loading = true;
      try {
        const { list } = await getProductList(params);
        this.list = list;
      } finally {
        this.loading = false;
      }
    },
    async saveProduct(form) {
      return form.id ? updateProduct(form) : createProduct(form);
    },
    async switchStatus(payload) {
      return toggleProductStatus(payload);
    }
  }
});
