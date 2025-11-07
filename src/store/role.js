import { defineStore } from 'pinia';
import { getRoles, updateRole, createRole } from '@/api/role';

export const useRoleStore = defineStore('role', {
  state: () => ({
    list: [],
    loading: false
  }),
  actions: {
    async fetchRoles() {
      this.loading = true;
      try {
        this.list = await getRoles();
      } finally {
        this.loading = false;
      }
    },
    async saveRole(payload) {
      return payload.id ? updateRole(payload) : createRole(payload);
    }
  }
});
