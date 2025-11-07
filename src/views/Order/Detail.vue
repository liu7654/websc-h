<template>
  <el-card v-if="orderStore.detail">
    <template #header>
      <span>订单详情 - {{ orderStore.detail.orderNo }}</span>
    </template>
    <el-descriptions :column="2" border>
      <el-descriptions-item label="订单号">{{ orderStore.detail.orderNo }}</el-descriptions-item>
      <el-descriptions-item label="用户">{{ orderStore.detail.customer }}</el-descriptions-item>
      <el-descriptions-item label="金额">￥{{ orderStore.detail.amount }}</el-descriptions-item>
      <el-descriptions-item label="状态">{{ statusLabel(orderStore.detail.status) }}</el-descriptions-item>
      <el-descriptions-item label="支付方式">{{ orderStore.detail.payment }}</el-descriptions-item>
      <el-descriptions-item label="下单时间">{{ orderStore.detail.createdAt }}</el-descriptions-item>
    </el-descriptions>

    <el-divider>商品信息</el-divider>
    <el-table :data="orderStore.detail.items">
      <el-table-column prop="name" label="商品" />
      <el-table-column prop="price" label="单价" />
      <el-table-column prop="quantity" label="数量" />
    </el-table>
  </el-card>
</template>

<script setup>
import { onMounted } from 'vue';
import { useRoute } from 'vue-router';
import { useOrderStore } from '@/store/order';

const route = useRoute();
const orderStore = useOrderStore();

const statusLabel = value => {
  const map = { pending: '待支付', paid: '已支付', shipped: '已发货' };
  return map[value] || value;
};

onMounted(() => orderStore.fetchOrderDetail(Number(route.params.id)));
</script>
