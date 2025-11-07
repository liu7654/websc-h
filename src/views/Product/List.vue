<template>
  <el-card>
    <template #header>
      <div class="card-header">
        <span>商品列表</span>
        <PermissionButton type="primary" perm="product:create" @click="handleCreate">
          新增商品
        </PermissionButton>
      </div>
    </template>
    <el-form :inline="true" class="mb16">
      <el-form-item>
        <el-input v-model="keyword" placeholder="搜索商品" @keyup.enter="fetch" />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="fetch">查询</el-button>
      </el-form-item>
    </el-form>

    <el-table :data="productStore.list" v-loading="productStore.loading">
      <el-table-column prop="name" label="商品名称" />
      <el-table-column prop="price" label="价格">
        <template #default="{ row }">￥{{ row.price }}</template>
      </el-table-column>
      <el-table-column prop="stock" label="库存" />
      <el-table-column prop="status" label="状态">
        <template #default="{ row }">
          <el-tag :type="row.status === 'on' ? 'success' : 'info'">
            {{ row.status === 'on' ? '上架' : '下架' }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="220">
        <template #default="{ row }">
          <PermissionButton type="primary" link perm="product:edit" @click="handleEdit(row)">
            编辑
          </PermissionButton>
          <PermissionButton type="warning" link perm="product:status" @click="handleToggle(row)">
            上下架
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
import { useProductStore } from '@/store/product';

const router = useRouter();
const productStore = useProductStore();
const keyword = ref('');

const fetch = () => productStore.fetchProducts({ keyword: keyword.value });
const handleCreate = () => router.push('/products/edit/new');
const handleEdit = row => router.push(`/products/edit/${row.id}`);
const handleToggle = async row => {
  await productStore.switchStatus({ id: row.id, status: row.status === 'on' ? 'off' : 'on' });
  row.status = row.status === 'on' ? 'off' : 'on';
  ElMessage.success('状态已更新（模拟）');
};

onMounted(fetch);
</script>

<style scoped>
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.mb16 {
  margin-bottom: 16px;
}
</style>
