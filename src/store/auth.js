import { defineStore } from 'pinia';
import { login as loginApi, fetchProfile } from '@/api/auth';
import { getToken, setToken, clearToken, getLocalUser, setLocalUser, clearLocalUser } from '@/utils/auth';
import { usePermissionStore } from './permission';
import { resetRouter } from '@/router';

export const useAuthStore = defineStore('auth', {
  state: () => ({
    token: getToken(),
    userInfo: getLocalUser()
  }),
  getters: {
    isAuthenticated: state => Boolean(state.token),
    roleKey: state => state.userInfo?.roleKey,
    roleName: state => state.userInfo?.roleName || '访客',
    avatar: state => state.userInfo?.avatar || 'https://dummyimage.com/80x80/409eff/fff&text=AD'
  },
  actions: {
    async login(payload) {
      const { token, user } = await loginApi(payload);
      this.token = token;
      this.userInfo = user;
      setToken(token);
      setLocalUser(user);
      usePermissionStore().reset();
    },
    async refreshProfile() {
      if (!this.userInfo?.id) return;
      const profile = await fetchProfile(this.userInfo.id);
      this.userInfo = profile;
      setLocalUser(profile);
    },
    logout() {
      this.token = null;
      this.userInfo = null;
      clearToken();
      clearLocalUser();
      usePermissionStore().reset();
      resetRouter(); // 重置路由，清除动态添加的路由
    }
  }
});
