<template>
  <div class="sidebar">
    <div class="logo" :class="{ collapsed }">
      <span v-if="!collapsed">WebSC 管理台</span>
      <span v-else>WS</span>
    </div>
    <el-menu
      :default-active="activePath"
      background-color="transparent"
      text-color="#333"
      active-text-color="#4facfe"
      :collapse="collapsed"
      router
    >
      <template v-for="route in menus" :key="route.path">
        <el-menu-item :index="getMenuPath(route)">
          <el-icon :size="16">
            <component :is="resolveIcon(route.meta.icon)" />
          </el-icon>
          <span>{{ route.meta.title }}</span>
        </el-menu-item>
      </template>
    </el-menu>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useRoute } from 'vue-router';
import * as ElementIcons from '@element-plus/icons-vue';
import { usePermissionStore } from '@/store/permission';

const props = defineProps({
  collapsed: Boolean
});

const route = useRoute();
const permissionStore = usePermissionStore();
const menus = computed(() => permissionStore.menuTree);
const activePath = computed(() => route.path);

// 根据字符串标识获取 Element Plus 图标组件。
const resolveIcon = name => {
  if (!name) return ElementIcons.Menu;
  return ElementIcons[name] || ElementIcons.Menu;
};

const getMenuPath = route => (route.path.startsWith('/') ? route.path : `/${route.path}`);
</script>

<style scoped>
.sidebar {
  height: 100vh;
  display: flex;
  flex-direction: column;
  background: linear-gradient(180deg, #f0f8ff 0%, #e6f4ff 100%);
  position: relative;
  overflow: hidden;
  box-shadow: 2px 0 12px rgba(79, 172, 254, 0.08);
}

/* 侧边栏背景装饰 - 蓝色光晕动画 */
.sidebar::before {
  content: '';
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(circle, rgba(79, 172, 254, 0.08) 0%, transparent 70%);
  animation: pulse 8s ease-in-out infinite;
}

@keyframes pulse {
  0%, 100% {
    transform: translate(0, 0) scale(1);
    opacity: 0.5;
  }
  50% {
    transform: translate(10px, 10px) scale(1.1);
    opacity: 0.8;
  }
}

.logo {
  height: 64px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #4facfe 0%, #00f2fe 70%, #667eea 100%);
  font-weight: 700;
  font-size: 20px;
  letter-spacing: 1px;
  color: #fff;
  border-bottom: 1px solid rgba(79, 172, 254, 0.15);
  position: relative;
  z-index: 1;
  transition: all 0.3s ease;
  box-shadow: 0 2px 8px rgba(79, 172, 254, 0.15);
}

.logo:hover {
  box-shadow: 0 4px 12px rgba(79, 172, 254, 0.25);
  transform: translateY(-1px);
}

.logo.collapsed {
  font-size: 18px;
}

/* 菜单样式优化 - 浅色主题 */
.el-menu {
  border: none;
  background: transparent !important;
  position: relative;
  z-index: 1;
  padding: 8px 0;
}

:deep(.el-menu-item) {
  margin: 4px 12px;
  padding: 0 16px;
  height: 48px;
  line-height: 48px;
  border-radius: 10px;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
  color: #333;
  font-weight: 500;
  display: flex;
  align-items: center;
}

:deep(.el-menu-item)::before {
  content: '';
  position: absolute;
  left: 0;
  top: 0;
  width: 4px;
  height: 100%;
  background: var(--gradient-primary);
  transform: scaleY(0);
  transition: transform 0.3s ease;
  border-radius: 0 4px 4px 0;
}

:deep(.el-menu-item:hover) {
  background: linear-gradient(90deg, rgba(79, 172, 254, 0.15) 0%, rgba(79, 172, 254, 0.08) 100%);
  color: #4facfe;
  transform: translateX(2px);
}

:deep(.el-menu-item.is-active) {
  background: linear-gradient(90deg, rgba(79, 172, 254, 0.2) 0%, rgba(0, 242, 254, 0.12) 70%, rgba(102, 126, 234, 0.08) 100%);
  color: #4facfe;
  font-weight: 600;
  box-shadow: 0 2px 8px rgba(79, 172, 254, 0.15);
}

:deep(.el-menu-item.is-active)::before {
  transform: scaleY(1);
}

:deep(.el-menu-item span) {
  margin-left: 10px;
  font-weight: inherit;
  font-size: 14px;
}

:deep(.el-menu-item .el-icon) {
  margin-right: 0;
  transition: all 0.3s ease;
  color: inherit;
  flex-shrink: 0;
}

:deep(.el-menu-item:hover .el-icon) {
  transform: scale(1.1) rotate(3deg);
}

:deep(.el-menu-item.is-active .el-icon) {
  color: #4facfe;
}

/* 收起状态样式 */
:deep(.el-menu--collapse .el-menu-item) {
  display: flex;
  justify-content: center;
}

:deep(.el-menu--collapse .el-menu-item .el-icon) {
  font-size: 18px !important;
  width: 18px !important;
  height: 18px !important;
}

:deep(.el-menu--collapse .el-menu-item .el-icon svg) {
  width: 18px !important;
  height: 18px !important;
}
</style>
