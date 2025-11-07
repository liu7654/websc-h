<template>
  <el-card>
    <template #header>
      <span>订单列表</span>
    </template>
    <el-form :inline="true" class="mb16">
      <el-form-item label="状态">
        <el-select v-model="status" placeholder="全部" style="width: 160px">
          <el-option label="全部" value="" />
          <el-option label="待支付" value="pending" />
          <el-option label="已支付" value="paid" />
          <el-option label="已发货" value="shipped" />
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-input v-model="keyword" placeholder="订单号" />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="fetch">筛选</el-button>
      </el-form-item>
    </el-form>

    <el-table :data="orderStore.list" v-loading="orderStore.loading">
      <el-table-column prop="orderNo" label="订单号" />
      <el-table-column prop="customer" label="用户" />
      <el-table-column prop="amount" label="金额">
        <template #default="{ row }">￥{{ row.amount }}</template>
      </el-table-column>
      <el-table-column prop="status" label="状态">
        <template #default="{ row }">
          <el-tag :type="statusType(row.status)">{{ statusLabel(row.status) }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="160">
        <template #default="{ row }">
          <PermissionButton type="primary" link perm="order:detail" @click="handleDetail(row)">
            查看
          </PermissionButton>
          <PermissionButton type="success" link perm="order:ship" @click="handleShip(row)">
            发货
          </PermissionButton>
        </template>
      </el-table-column>
    </el-table>
  </el-card>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { ElMessage } from 'element-plus';
import { useRouter } from 'vue-router';
import PermissionButton from '@/components/PermissionButton.vue';
import { useOrderStore } from '@/store/order';

const router = useRouter();
const orderStore = useOrderStore();
const status = ref('');
const keyword = ref('');

const fetch = () => orderStore.fetchOrders({ status: status.value, keyword: keyword.value });
const handleDetail = row => router.push(`/orders/${row.id}`);
const handleShip = async row => {
  await orderStore.updateStatus({ id: row.id, status: 'shipped' });
  row.status = 'shipped';
  ElMessage.success('发货成功（模拟）');
};

const statusLabel = value => {
  const map = { pending: '待支付', paid: '已支付', shipped: '已发货' };
  return map[value] || value;
};

const statusType = value => ({ pending: 'warning', paid: 'success', shipped: 'info' }[value] || 'default');

onMounted(fetch);
</script>

<style scoped>
.mb16 {
  margin-bottom: 16px;
}
</style>
