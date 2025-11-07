<template>
  <el-card>
    <template #header>
      <span>{{ isCreate ? '新增商品' : '编辑商品' }}</span>
    </template>
    <el-form ref="formRef" :model="form" :rules="rules" label-width="100px">
      <el-form-item label="商品名称" prop="name">
        <el-input v-model="form.name" />
      </el-form-item>
      <el-form-item label="价格" prop="price">
        <el-input-number v-model="form.price" :min="0" :step="1" />
      </el-form-item>
      <el-form-item label="库存" prop="stock">
        <el-input-number v-model="form.stock" :min="0" />
      </el-form-item>
      <el-form-item label="状态">
        <el-radio-group v-model="form.status">
          <el-radio-button label="on">上架</el-radio-button>
          <el-radio-button label="off">下架</el-radio-button>
        </el-radio-group>
      </el-form-item>
      <el-form-item label="简介">
        <el-input v-model="form.desc" type="textarea" :rows="4" />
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
import { useProductStore } from '@/store/product';

const router = useRouter();
const route = useRoute();
const productStore = useProductStore();
const formRef = ref();
const form = reactive({
  id: null,
  name: '',
  price: 0,
  stock: 0,
  status: 'on',
  desc: ''
});

const isCreate = computed(() => route.params.id === 'new');

const rules = {
  name: [{ required: true, message: '请输入商品名称', trigger: 'blur' }]
};

const init = async () => {
  await productStore.fetchProducts();
  if (!isCreate.value) {
    const target = productStore.list.find(item => String(item.id) === route.params.id);
    if (target) Object.assign(form, target);
  }
};

const handleSubmit = () => {
  formRef.value.validate(async valid => {
    if (!valid) return;
    await productStore.saveProduct(form);
    ElMessage.success('保存成功（模拟）');
    router.push('/products');
  });
};

onMounted(init);
</script>
