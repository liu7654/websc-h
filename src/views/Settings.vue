<template>
  <el-card>
    <template #header>
      <span>系统设置</span>
    </template>
    <el-form label-width="140px">
      <el-form-item label="主题颜色">
        <el-color-picker v-model="theme" />
      </el-form-item>
      <el-form-item label="多语言">
        <el-select v-model="locale" style="width: 200px">
          <el-option label="简体中文" value="zh-CN" />
          <el-option label="English" value="en-US" />
        </el-select>
      </el-form-item>
      <el-form-item label="Mock 开关">
        <el-switch v-model="mock" />
      </el-form-item>
    </el-form>
  </el-card>
</template>

<script setup>
import { ref } from 'vue';

const theme = ref('#409eff');
const locale = ref('zh-CN');
const mock = ref(true);
</script>
