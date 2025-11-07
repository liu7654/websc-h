import Layout from '@/components/Layout.vue';

export const asyncRoutes = [
  {
    path: 'dashboard',
    name: 'Dashboard',
    component: () => import('@/views/Dashboard.vue'),
    meta: { title: '仪表盘', icon: 'DataBoard', perm: 'dashboard:view' }
  },
  {
    path: 'users',
    name: 'UserList',
    component: () => import('@/views/User/List.vue'),
    meta: { title: '用户管理', icon: 'UserFilled', perm: 'user:list' }
  },
  {
    path: 'users/edit/:id',
    name: 'UserEdit',
    component: () => import('@/views/User/Edit.vue'),
    meta: { title: '编辑用户', hidden: true, perm: 'user:edit' }
  },
  {
    path: 'products',
    name: 'ProductList',
    component: () => import('@/views/Product/List.vue'),
    meta: { title: '商品管理', icon: 'Goods', perm: 'product:list' }
  },
  {
    path: 'products/edit/:id',
    name: 'ProductEdit',
    component: () => import('@/views/Product/Edit.vue'),
    meta: { title: '编辑商品', hidden: true, perm: 'product:edit' }
  },
  {
    path: 'orders',
    name: 'OrderList',
    component: () => import('@/views/Order/List.vue'),
    meta: { title: '订单管理', icon: 'List', perm: 'order:list' }
  },
  {
    path: 'orders/:id',
    name: 'OrderDetail',
    component: () => import('@/views/Order/Detail.vue'),
    meta: { title: '订单详情', hidden: true, perm: 'order:detail' }
  },
  {
    path: 'roles',
    name: 'RoleList',
    component: () => import('@/views/Role/List.vue'),
    meta: { title: '角色权限', icon: 'Lock', perm: 'role:list' }
  },
  {
    path: 'roles/edit/:id',
    name: 'RoleEdit',
    component: () => import('@/views/Role/Edit.vue'),
    meta: { title: '编辑角色', hidden: true, perm: 'role:edit' }
  },
  {
    path: 'logs',
    name: 'Logs',
    component: () => import('@/views/Logs.vue'),
    meta: { title: '操作日志', icon: 'Document', perm: 'log:list' }
  },
  {
    path: 'settings',
    name: 'Settings',
    component: () => import('@/views/Settings.vue'),
    meta: { title: '系统设置', icon: 'Setting', perm: 'setting:manage' }
  },
  {
    path: 'permission-test',
    name: 'PermissionTest',
    component: () => import('@/views/PermissionTest.vue'),
    meta: { title: '权限测试', icon: 'Key', perm: 'dashboard:view' }
  }
];

export const constantRoutes = [
  {
    path: '/login',
    name: 'Login',
    component: () => import('@/views/Login.vue'),
    meta: { title: '登录', public: true }
  },
  {
    path: '/',
    name: 'Root',
    component: Layout,
    redirect: '/dashboard',
    children: []
  }
];

// 404 fallback 路由 - 需要在动态路由之后添加
export const fallbackRoute = {
  path: '/:pathMatch(.*)*',
  name: 'NotFound',
  redirect: '/dashboard'
};
