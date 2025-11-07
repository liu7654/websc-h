<template>
  <el-card>
    <template #header>
      <span>操作日志</span>
    </template>
    <el-table :data="logStore.list" v-loading="logStore.loading">
      <el-table-column prop="user" label="操作人" />
      <el-table-column prop="action" label="行为" />
      <el-table-column prop="module" label="模块" />
      <el-table-column prop="createdAt" label="时间" />
    </el-table>
  </el-card>
</template>

<script setup>
import { onMounted } from 'vue';
import { useLogStore } from '@/store/log';

const logStore = useLogStore();

onMounted(() => logStore.fetchLogs());
</script>
