<template>
  <el-button v-permission="perm" v-bind="$attrs" @click="$emit('click', $event)">
    <slot />
  </el-button>
</template>

<script setup>
// 统一封装按钮权限判断，复用性更好。
defineProps({
  perm: {
    type: String,
    required: true
  }
});
</script>
