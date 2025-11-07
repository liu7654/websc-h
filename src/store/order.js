import { defineStore } from 'pinia';
import { getOrderList, getOrderDetail, updateOrderStatus } from '@/api/order';

export const useOrderStore = defineStore('order', {
  state: () => ({
    list: [],
    loading: false,
    detail: null
  }),
  actions: {
    async fetchOrders(params) {
      this.loading = true;
      try {
        const { list } = await getOrderList(params);
        this.list = list;
      } finally {
        this.loading = false;
      }
    },
    async fetchOrderDetail(id) {
      this.detail = await getOrderDetail(id);
    },
    async updateStatus(payload) {
      return updateOrderStatus(payload);
    }
  }
});
