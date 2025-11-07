import { createRouter, createWebHistory } from 'vue-router';
import { constantRoutes, fallbackRoute } from './routes';
import { useAuthStore } from '@/store/auth';
import { usePermissionStore } from '@/store/permission';

const router = createRouter({
  history: createWebHistory(),
  routes: constantRoutes
});

// 重置路由器函数 - 用于登出时清理动态路由
export const resetRouter = () => {
  const newRouter = createRouter({
    history: createWebHistory(),
    routes: constantRoutes
  });
  router.matcher = newRouter.matcher;
};

// 全局路由守卫：确保登录 -> 拉取权限 -> 挂载动态路由。
router.beforeEach(async (to, from, next) => {
  const authStore = useAuthStore();
  const permissionStore = usePermissionStore();

  // 公开路由直接放行
  if (to.meta.public) return next();
  
  // 未登录跳转到登录页
  if (!authStore.isAuthenticated) {
    return next({ path: '/login', replace: true });
  }

  // 如果权限未就绪，初始化权限并动态添加路由
  if (!permissionStore.isReady) {
    try {
      await permissionStore.bootstrapPermissions(authStore.userInfo);
      
      // 动态添加路由
      if (permissionStore.authorizedRoutes.length > 0) {
        permissionStore.authorizedRoutes.forEach(route => {
          router.addRoute('Root', route);
        });
        console.log('✅ 动态路由已添加:', permissionStore.authorizedRoutes.map(r => r.path));
      } else {
        console.warn('⚠️ 没有授权路由可添加');
      }
      
      // 最后添加 fallback 路由，确保它在所有动态路由之后
      router.addRoute(fallbackRoute);
      console.log('✅ Fallback 路由已添加');
      
      permissionStore.markReady();
      
      // 重新导航到目标路由，确保动态路由已加载
      return next({ ...to, replace: true });
    } catch (error) {
      console.error('❌ 权限初始化失败:', error);
      // 初始化失败时，标记为已就绪以避免无限循环
      permissionStore.markReady();
      // 即使失败也要添加 fallback 路由
      router.addRoute(fallbackRoute);
      return next('/dashboard');
    }
  }

  // 检查路由权限
  if (to.meta.perm && !permissionStore.hasPermission(to.meta.perm)) {
    // 没有权限时跳转到 dashboard
    // 只有当目标路由不是 dashboard 时才跳转，避免循环
    if (to.path !== '/dashboard') {
      return next('/dashboard');
    } else {
      // 如果连 dashboard 都没权限，跳到第一个有权限的路由
      const firstRoute = permissionStore.authorizedRoutes[0];
      if (firstRoute) {
        return next(`/${firstRoute.path}`);
      }
      // 如果没有任何授权路由，返回登录页
      authStore.logout();
      return next('/login');
    }
  }

  next();
});

export default router;
