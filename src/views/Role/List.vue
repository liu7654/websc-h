<template>
  <el-card>
    <template #header>
      <div class="card-header">
        <span>角色列表</span>
        <PermissionButton type="primary" perm="role:create" @click="handleCreate">
          新增角色
        </PermissionButton>
      </div>
    </template>
    <el-table :data="roleStore.list" v-loading="roleStore.loading">
      <el-table-column prop="name" label="角色名称" />
      <el-table-column prop="key" label="标识" />
      <el-table-column prop="permissions" label="权限点">
        <template #default="{ row }">
          <el-tag v-for="perm in row.permissions" :key="perm" size="small" class="perm-tag">
            {{ perm }}
          </el-tag>
        </template>
      </el-table-column>
      <el-table-column label="操作" width="160">
        <template #default="{ row }">
          <PermissionButton type="primary" link perm="role:edit" @click="handleEdit(row)">
            编辑
          </PermissionButton>
        </template>
      </el-table-column>
    </el-table>
  </el-card>
</template>

<script setup>
import { onMounted } from 'vue';
import { useRouter } from 'vue-router';
import PermissionButton from '@/components/PermissionButton.vue';
import { useRoleStore } from '@/store/role';

const router = useRouter();
const roleStore = useRoleStore();

const handleCreate = () => router.push('/roles/edit/new');
const handleEdit = row => router.push(`/roles/edit/${row.id}`);

onMounted(() => roleStore.fetchRoles());
</script>

<style scoped>
.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.perm-tag + .perm-tag {
  margin-left: 4px;
}
</style>
