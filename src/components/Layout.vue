<template>
  <el-container class="layout-shell">
    <el-aside :width="collapsed ? '64px' : '220px'">
      <Sidebar :collapsed="collapsed" />
    </el-aside>
    <el-container>
      <el-header height="64px">
        <HeaderBar :collapsed="collapsed" @toggle="toggleCollapse" />
      </el-header>
      <el-main>
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

<script setup>
import { ref } from 'vue';
import Sidebar from './Sidebar.vue';
import HeaderBar from './HeaderBar.vue';

const collapsed = ref(false);
const toggleCollapse = () => (collapsed.value = !collapsed.value);
</script>

<style scoped>
.layout-shell {
  min-height: 100vh;
  background-color: var(--color-bg);
}

.el-aside {
  background: linear-gradient(180deg, #f0f8ff 0%, #e6f4ff 100%);
  color: #333;
  transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  overflow: hidden;
  box-shadow: 2px 0 12px rgba(79, 172, 254, 0.1);
  position: relative;
  z-index: 100;
}

.el-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px) saturate(180%);
  box-shadow: 0 2px 16px rgba(0, 0, 0, 0.06);
  padding: 0 24px;
  border-bottom: 1px solid rgba(79, 172, 254, 0.15);
  position: relative;
  z-index: 99;
}

.el-main {
  background: var(--color-bg);
  padding: 24px;
  animation: fadeIn 0.4s ease-out;
  min-height: calc(100vh - 64px);
  position: relative;
}

/* 主内容区域背景装饰 - 蓝色光晕 */
.el-main::before {
  content: '';
  position: fixed;
  top: 64px;
  right: -100px;
  width: 400px;
  height: 400px;
  background: radial-gradient(circle, rgba(79, 172, 254, 0.1) 0%, transparent 70%);
  border-radius: 50%;
  pointer-events: none;
  z-index: 0;
}

.el-main::after {
  content: '';
  position: fixed;
  bottom: -100px;
  left: -100px;
  width: 300px;
  height: 300px;
  background: radial-gradient(circle, rgba(0, 242, 254, 0.08) 0%, transparent 70%);
  border-radius: 50%;
  pointer-events: none;
  z-index: 0;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>
