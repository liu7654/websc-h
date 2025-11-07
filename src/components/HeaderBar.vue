<template>
  <div class="header-bar">
    <div class="left">
      <el-button link @click="$emit('toggle')">
        <el-icon><Fold /></el-icon>
      </el-button>
      <el-breadcrumb separator="/">
        <el-breadcrumb-item v-for="item in breadcrumbs" :key="item.path">
          {{ item.meta.title || item.name }}
        </el-breadcrumb-item>
      </el-breadcrumb>
    </div>
    <div class="right">
      <el-tag type="success" effect="dark">{{ authStore.roleName }}</el-tag>
      <el-dropdown @command="handleCommand">
        <span class="user-entry">
          <el-avatar size="small" :src="authStore.avatar" />
          <span class="username">{{ authStore.userInfo?.name || '管理员' }}</span>
        </span>
        <template #dropdown>
          <el-dropdown-menu>
            <el-dropdown-item command="profile">账号信息</el-dropdown-item>
            <el-dropdown-item command="logout">安全退出</el-dropdown-item>
          </el-dropdown-menu>
        </template>
      </el-dropdown>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { Fold } from '@element-plus/icons-vue';
import { useAuthStore } from '@/store/auth';

const router = useRouter();
const route = useRoute();
const authStore = useAuthStore();

// 面包屑信息从 matched 路由中提取。
const breadcrumbs = computed(() => route.matched.filter(item => item.meta && !item.meta.hidden));

const handleCommand = command => {
  if (command === 'logout') {
    authStore.logout();
    router.replace('/login');
  }
  if (command === 'profile') {
    router.push('/settings');
  }
};
</script>

<style scoped>
.header-bar {
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  position: relative;
}

/* 添加底部渐变装饰线 */
.header-bar::after {
  content: '';
  position: absolute;
  bottom: 0;
  left: 0;
  width: 100%;
  height: 2px;
  background: var(--gradient-primary);
  opacity: 0.3;
}

.left {
  display: flex;
  align-items: center;
  gap: 16px;
}

.left :deep(.el-button) {
  font-size: 20px;
  color: var(--color-primary);
  transition: all 0.3s ease;
}

.left :deep(.el-button:hover) {
  color: var(--color-secondary);
  transform: scale(1.1);
}

.left :deep(.el-breadcrumb) {
  font-weight: 500;
}

.left :deep(.el-breadcrumb__item:last-child .el-breadcrumb__inner) {
  background: var(--gradient-primary);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  font-weight: 600;
}

.right {
  display: flex;
  align-items: center;
  gap: 16px;
}

.right :deep(.el-tag) {
  background: var(--gradient-primary);
  border: none;
  color: white;
  font-weight: 600;
  padding: 4px 16px;
  border-radius: 20px;
  box-shadow: 0 2px 8px rgba(102, 126, 234, 0.3);
}

.user-entry {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  color: #303133;
  padding: 6px 12px;
  border-radius: 20px;
  transition: all 0.3s ease;
  background: rgba(79, 172, 254, 0.08);
}

.user-entry:hover {
  background: rgba(79, 172, 254, 0.12);
  transform: translateY(-1px);
}

.user-entry :deep(.el-avatar) {
  border: 2px solid rgba(79, 172, 254, 0.3);
  transition: all 0.3s ease;
}

.user-entry:hover :deep(.el-avatar) {
  border-color: var(--color-primary);
  box-shadow: 0 2px 8px rgba(79, 172, 254, 0.45);
}

.username {
  font-weight: 600;
  background: var(--gradient-primary);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
</style>
