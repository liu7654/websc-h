<template>
  <el-card>
    <template #header>
      <span>{{ isCreate ? '新增角色' : '编辑角色' }}</span>
    </template>
    <el-form ref="formRef" :model="form" :rules="rules" label-width="120px">
      <el-form-item label="角色名称" prop="name">
        <el-input v-model="form.name" />
      </el-form-item>
      <el-form-item label="角色标识" prop="key">
        <el-input v-model="form.key" />
      </el-form-item>
      <el-form-item label="权限点">
        <el-checkbox-group v-model="form.permissions">
          <el-checkbox v-for="perm in permissionOptions" :key="perm.key" :label="perm.key">
            {{ perm.label }}
          </el-checkbox>
        </el-checkbox-group>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="handleSubmit">保存</el-button>
        <el-button @click="router.back()">取消</el-button>
      </el-form-item>
    </el-form>
  </el-card>
</template>

<script setup>
import { reactive, ref, computed, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { ElMessage } from 'element-plus';
import { useRoleStore } from '@/store/role';
import { asyncRoutes } from '@/router/routes';

const router = useRouter();
const route = useRoute();
const roleStore = useRoleStore();
const formRef = ref();
const form = reactive({
  id: null,
  name: '',
  key: '',
  permissions: []
});

const isCreate = computed(() => route.params.id === 'new');
const permissionOptions = asyncRoutes
  .filter(route => route.meta?.perm)
  .map(route => ({ key: route.meta.perm, label: route.meta.title }));

const rules = {
  name: [{ required: true, message: '请输入角色名称', trigger: 'blur' }],
  key: [{ required: true, message: '请输入角色标识', trigger: 'blur' }]
};

const init = async () => {
  await roleStore.fetchRoles();
  if (!isCreate.value) {
    const target = roleStore.list.find(item => String(item.id) === route.params.id);
    if (target) Object.assign(form, target);
  }
};

const handleSubmit = () => {
  formRef.value.validate(async valid => {
    if (!valid) return;
    await roleStore.saveRole(form);
    ElMessage.success('角色保存成功（模拟）');
    router.push('/roles');
  });
};

onMounted(init);
</script>
