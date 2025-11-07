import { defineStore } from 'pinia';
import { getLogs } from '@/api/log';

export const useLogStore = defineStore('log', {
  state: () => ({
    list: [],
    loading: false
  }),
  actions: {
    async fetchLogs() {
      this.loading = true;
      try {
        this.list = await getLogs();
      } finally {
        this.loading = false;
      }
    }
  }
});
