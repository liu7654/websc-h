<template>
  <el-card>
    <template #header>
      <div class="card-header">
        <span>用户列表</span>
        <div>
          <PermissionButton type="primary" perm="user:create" @click="handleCreate">
            新增用户
          </PermissionButton>
        </div>
      </div>
    </template>

    <el-form :inline="true" class="mb16">
      <el-form-item>
        <el-input v-model="keyword" placeholder="搜索姓名/账号" clearable @keyup.enter="fetch" />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="fetch">查询</el-button>
        <el-button @click="reset">重置</el-button>
      </el-form-item>
    </el-form>

    <el-table :data="userStore.list" v-loading="userStore.loading">
      <el-table-column prop="name" label="姓名" />
      <el-table-column prop="username" label="账号" />
      <el-table-column prop="roleName" label="角色" />
      <el-table-column prop="status" label="状态">
        <template #default="{ row }">
          <el-tag :type="row.status === 'enabled' ? 'success' : 'info'">
            {{ row.status === 'enabled' ? '启用' : '禁用' }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="220">
        <template #default="{ row }">
          <PermissionButton type="primary" link perm="user:edit" @click="handleEdit(row)">
            编辑
          </PermissionButton>
          <PermissionButton type="warning" link perm="user:disable" @click="handleToggle(row)">
            {{ row.status === 'enabled' ? '禁用' : '启用' }}
          </PermissionButton>
          <PermissionButton type="danger" link perm="user:delete" @click="handleDelete(row)">
            删除
          </PermissionButton>
        </template>
      </el-table-column>
    </el-table>
  </el-card>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import { useRouter } from 'vue-router';
import PermissionButton from '@/components/PermissionButton.vue';
import { useUserStore } from '@/store/user';

const router = useRouter();
const userStore = useUserStore();
const keyword = ref('');

const fetch = () => userStore.fetchUsers({ keyword: keyword.value });
const reset = () => {
  keyword.value = '';
  fetch();
};

const handleCreate = () => router.push('/users/edit/new');
const handleEdit = row => router.push(`/users/edit/${row.id}`);

const handleToggle = row => {
  const status = row.status === 'enabled' ? 'disabled' : 'enabled';
  ElMessage.success(`已${status === 'enabled' ? '启用' : '禁用'}`);
  row.status = status;
};

const handleDelete = row => {
  ElMessageBox.confirm(`确认删除用户「${row.name}」吗？`, '提示').then(async () => {
    await userStore.deleteUser(row.id);
    ElMessage.success('删除成功（模拟）');
  });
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
