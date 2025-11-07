import { defineStore } from 'pinia';
import { asyncRoutes } from '@/router/routes';
import { getRoles } from '@/api/role';

// 根据权限数组过滤出最终可访问的路由集合。
const deepFilter = (routes, permissions) => {
  return routes.reduce((acc, route) => {
    if (route.meta?.perm && !permissions.includes(route.meta.perm)) {
      return acc;
    }
    const current = { ...route };
    if (current.children?.length) {
      current.children = deepFilter(current.children, permissions);
    }
    acc.push(current);
    return acc;
  }, []);
};

export const usePermissionStore = defineStore('permission', {
  state: () => ({
    permissions: [],
    authorizedRoutes: [],
    menuTree: [],
    isReady: false
  }),
  actions: {
    async bootstrapPermissions(userInfo) {
      if (!userInfo?.roleKey) {
        console.warn('用户信息不完整，无法加载权限');
        // 即使没有用户信息，也应该设置一些默认值，避免循环
        this.permissions = [];
        this.authorizedRoutes = [];
        this.menuTree = [];
        return;
      }
      
      try {
        const roles = await getRoles();
        if (!roles || roles.length === 0) {
          console.warn('角色列表为空');
          this.permissions = [];
          this.authorizedRoutes = [];
          this.menuTree = [];
          return;
        }
        
        const currentRole = roles.find(role => role.key === userInfo.roleKey) || roles[0];
        this.permissions = currentRole.permissions || [];
        const allowedRoutes = deepFilter(asyncRoutes, this.permissions);
        this.authorizedRoutes = allowedRoutes;
        this.menuTree = allowedRoutes.filter(route => !route.meta?.hidden);
      } catch (error) {
        console.error('加载权限失败:', error);
        // 发生错误时设置默认值
        this.permissions = [];
        this.authorizedRoutes = [];
        this.menuTree = [];
        throw error; // 重新抛出错误，让路由守卫处理
      }
    },
    hasPermission(perm) {
      if (!perm) return true;
      if (!this.permissions.length) return false;
      return this.permissions.includes(perm);
    },
    markReady() {
      this.isReady = true;
    },
    reset() {
      this.permissions = [];
      this.authorizedRoutes = [];
      this.menuTree = [];
      this.isReady = false;
    }
  }
});
