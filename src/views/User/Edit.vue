<template>
  <el-card>
    <template #header>
      <span>{{ isCreate ? '新增用户' : '编辑用户' }}</span>
    </template>
    <el-form ref="formRef" :model="form" :rules="rules" label-width="100px">
      <el-form-item label="姓名" prop="name">
        <el-input v-model="form.name" />
      </el-form-item>
      <el-form-item label="账号" prop="username">
        <el-input v-model="form.username" />
      </el-form-item>
      <el-form-item v-if="isCreate" label="密码" prop="password">
        <el-input v-model="form.password" show-password />
      </el-form-item>
      <el-form-item label="角色" prop="roleKey">
        <el-select v-model="form.roleKey">
          <el-option v-for="role in roleStore.list" :key="role.key" :label="role.name" :value="role.key" />
        </el-select>
      </el-form-item>
      <el-form-item label="状态">
        <el-switch v-model="form.status" active-value="enabled" inactive-value="disabled" />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" @click="handleSubmit">保存</el-button>
        <el-button @click="router.back()">取消</el-button>
      </el-form-item>
    </el-form>
  </el-card>
</template>

<script setup>
import { reactive, ref, onMounted, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { ElMessage } from 'element-plus';
import { useUserStore } from '@/store/user';
import { useRoleStore } from '@/store/role';

const route = useRoute();
const router = useRouter();
const userStore = useUserStore();
const roleStore = useRoleStore();
const formRef = ref();
const form = reactive({
  id: null,
  name: '',
  username: '',
  password: '123456',
  roleKey: 'editor',
  status: 'enabled'
});

const isCreate = computed(() => route.params.id === 'new');

const rules = {
  name: [{ required: true, message: '请输入姓名', trigger: 'blur' }],
  username: [{ required: true, message: '请输入账号', trigger: 'blur' }],
  password: [{ required: true, message: '请输入密码', trigger: 'blur' }]
};

const init = async () => {
  await roleStore.fetchRoles();
  if (!isCreate.value) {
    await userStore.fetchUsers();
    const target = userStore.list.find(item => String(item.id) === route.params.id);
    if (target) Object.assign(form, target);
  }
};

const handleSubmit = () => {
  formRef.value.validate(async valid => {
    if (!valid) return;
    await userStore.saveUser(form);
    ElMessage.success('保存成功（模拟）');
    router.push('/users');
  });
};

onMounted(init);
</script>
