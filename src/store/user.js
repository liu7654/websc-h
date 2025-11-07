import { defineStore } from 'pinia';
import { getUserList, updateUser, createUser, removeUser, assignRole } from '@/api/user';

export const useUserStore = defineStore('user', {
  state: () => ({
    list: [],
    loading: false
  }),
  actions: {
    async fetchUsers(params) {
      this.loading = true;
      try {
        const { list } = await getUserList(params);
        this.list = list;
      } finally {
        this.loading = false;
      }
    },
    async saveUser(form) {
      return form.id ? updateUser(form) : createUser(form);
    },
    async deleteUser(id) {
      return removeUser(id);
    },
    async updateUserRole(payload) {
      return assignRole(payload);
    }
  }
});
