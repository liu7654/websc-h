<template>
  <div class="permission-test">
    <div class="page-header">
      <h1 class="page-title">权限控制测试</h1>
      <p class="page-subtitle">测试不同权限级别的控制效果</p>
    </div>

    <!-- 当前用户信息 -->
    <el-card class="user-info-card">
      <template #header>
        <div class="card-header">
          <span class="header-title">👤 当前登录信息</span>
        </div>
      </template>
      <el-descriptions :column="2" border>
        <el-descriptions-item label="用户名">{{ authStore.userInfo?.username }}</el-descriptions-item>
        <el-descriptions-item label="姓名">{{ authStore.userInfo?.name }}</el-descriptions-item>
        <el-descriptions-item label="角色">
          <el-tag type="primary">{{ authStore.roleName }}</el-tag>
        </el-descriptions-item>
        <el-descriptions-item label="角色Key">{{ authStore.userInfo?.roleKey }}</el-descriptions-item>
      </el-descriptions>
    </el-card>

    <!-- 权限列表 -->
    <el-card class="permissions-card">
      <template #header>
        <div class="card-header">
          <span class="header-title">🔐 当前拥有的权限</span>
          <el-tag>共 {{ permissionStore.permissions.length }} 个权限</el-tag>
        </div>
      </template>
      <div class="permissions-grid">
        <el-tag 
          v-for="perm in permissionStore.permissions" 
          :key="perm"
          type="success"
          effect="plain"
        >
          {{ perm }}
        </el-tag>
      </div>
    </el-card>

    <!-- 菜单权限测试 -->
    <el-card class="menu-test-card">
      <template #header>
        <div class="card-header">
          <span class="header-title">📋 菜单权限测试</span>
        </div>
      </template>
      <el-alert 
        title="说明：侧边栏菜单会根据当前用户权限自动显示/隐藏" 
        type="info" 
        :closable="false"
        style="margin-bottom: 16px"
      />
      <el-descriptions :column="1" border>
        <el-descriptions-item 
          v-for="route in allRoutes" 
          :key="route.path"
          :label="route.meta.title"
        >
          <el-tag v-if="hasRoutePermission(route)" type="success">✓ 有权限</el-tag>
          <el-tag v-else type="danger">✗ 无权限</el-tag>
          <span style="margin-left: 12px; color: #909399; font-size: 12px;">
            权限码: {{ route.meta.perm }}
          </span>
        </el-descriptions-item>
      </el-descriptions>
    </el-card>

    <!-- 按钮权限测试 -->
    <el-card class="button-test-card">
      <template #header>
        <div class="card-header">
          <span class="header-title">🔘 按钮级权限测试</span>
        </div>
      </template>
      
      <div class="test-section">
        <h3>1. 用户管理权限按钮</h3>
        <el-space wrap>
          <el-button v-permission="'user:list'" type="primary" plain>
            查看用户列表 (user:list)
          </el-button>
          <el-button v-permission="'user:create'" type="success" plain>
            创建用户 (user:create)
          </el-button>
          <el-button v-permission="'user:edit'" type="warning" plain>
            编辑用户 (user:edit)
          </el-button>
          <el-button v-permission="'user:delete'" type="danger" plain>
            删除用户 (user:delete)
          </el-button>
          <el-button v-permission="'user:disable'" type="info" plain>
            禁用用户 (user:disable)
          </el-button>
        </el-space>
      </div>

      <el-divider />

      <div class="test-section">
        <h3>2. 商品管理权限按钮</h3>
        <el-space wrap>
          <el-button v-permission="'product:list'" type="primary" plain>
            查看商品 (product:list)
          </el-button>
          <el-button v-permission="'product:create'" type="success" plain>
            创建商品 (product:create)
          </el-button>
          <el-button v-permission="'product:edit'" type="warning" plain>
            编辑商品 (product:edit)
          </el-button>
          <el-button v-permission="'product:status'" type="info" plain>
            上下架 (product:status)
          </el-button>
        </el-space>
      </div>

      <el-divider />

      <div class="test-section">
        <h3>3. 订单管理权限按钮</h3>
        <el-space wrap>
          <el-button v-permission="'order:list'" type="primary" plain>
            查看订单 (order:list)
          </el-button>
          <el-button v-permission="'order:detail'" type="info" plain>
            订单详情 (order:detail)
          </el-button>
          <el-button v-permission="'order:ship'" type="success" plain>
            订单发货 (order:ship)
          </el-button>
        </el-space>
      </div>

      <el-divider />

      <div class="test-section">
        <h3>4. 系统管理权限按钮</h3>
        <el-space wrap>
          <el-button v-permission="'role:list'" type="primary" plain>
            角色列表 (role:list)
          </el-button>
          <el-button v-permission="'role:edit'" type="warning" plain>
            编辑角色 (role:edit)
          </el-button>
          <el-button v-permission="'log:list'" type="info" plain>
            查看日志 (log:list)
          </el-button>
          <el-button v-permission="'setting:manage'" type="danger" plain>
            系统设置 (setting:manage)
          </el-button>
        </el-space>
      </div>
    </el-card>

    <!-- 权限验证测试 -->
    <el-card class="validation-test-card">
      <template #header>
        <div class="card-header">
          <span class="header-title">🧪 权限验证测试</span>
        </div>
      </template>
      
      <div class="test-section">
        <el-form :model="testForm" label-width="120px">
          <el-form-item label="权限码">
            <el-input 
              v-model="testForm.permission" 
              placeholder="例如: user:delete"
              style="width: 300px"
            />
          </el-form-item>
          <el-form-item>
            <el-button type="primary" @click="checkPermission">
              测试权限
            </el-button>
          </el-form-item>
        </el-form>

        <el-alert 
          v-if="testResult !== null"
          :type="testResult ? 'success' : 'error'"
          :closable="false"
        >
          <template #title>
            <span v-if="testResult">✅ 拥有权限 "{{ testForm.permission }}"</span>
            <span v-else>❌ 没有权限 "{{ testForm.permission }}"</span>
          </template>
        </el-alert>
      </div>
    </el-card>

    <!-- 切换账号测试 -->
    <el-card class="switch-account-card">
      <template #header>
        <div class="card-header">
          <span class="header-title">🔄 切换测试账号</span>
        </div>
      </template>
      
      <el-alert 
        title="提示：点击下方按钮可以快速切换不同角色的测试账号" 
        type="warning" 
        :closable="false"
        style="margin-bottom: 16px"
      />

      <el-space wrap size="large">
        <el-card shadow="hover" class="account-card" @click="switchAccount('admin')">
          <div class="account-icon admin">👑</div>
          <div class="account-title">超级管理员</div>
          <div class="account-desc">admin / 123456</div>
          <div class="account-perms">全部权限</div>
        </el-card>

        <el-card shadow="hover" class="account-card" @click="switchAccount('operator')">
          <div class="account-icon operator">👔</div>
          <div class="account-title">运营经理</div>
          <div class="account-desc">operator / 123456</div>
          <div class="account-perms">部分权限</div>
        </el-card>

        <el-card shadow="hover" class="account-card" @click="switchAccount('service')">
          <div class="account-icon service">💬</div>
          <div class="account-title">客服专员</div>
          <div class="account-desc">service / 123456</div>
          <div class="account-perms">基础权限</div>
        </el-card>
      </el-space>
    </el-card>
  </div>
</template>

<script setup>
import { ref, reactive, computed } from 'vue';
import { useRouter } from 'vue-router';
import { ElMessage, ElMessageBox } from 'element-plus';
import { useAuthStore } from '@/store/auth';
import { usePermissionStore } from '@/store/permission';
import { asyncRoutes } from '@/router/routes';

const router = useRouter();
const authStore = useAuthStore();
const permissionStore = usePermissionStore();

const testForm = reactive({
  permission: 'user:delete'
});

const testResult = ref(null);

// 所有路由（用于展示）
const allRoutes = computed(() => {
  return asyncRoutes.filter(route => !route.meta?.hidden);
});

// 检查路由权限
const hasRoutePermission = (route) => {
  if (!route.meta?.perm) return true;
  return permissionStore.hasPermission(route.meta.perm);
};

// 测试权限
const checkPermission = () => {
  if (!testForm.permission) {
    ElMessage.warning('请输入权限码');
    return;
  }
  testResult.value = permissionStore.hasPermission(testForm.permission);
};

// 切换账号
const switchAccount = async (accountType) => {
  const accounts = {
    admin: { username: 'admin', password: '123456', name: '超级管理员' },
    operator: { username: 'operator', password: '123456', name: '运营经理' },
    service: { username: 'service', password: '123456', name: '客服专员' }
  };

  const account = accounts[accountType];

  try {
    await ElMessageBox.confirm(
      `确定切换到账号 "${account.name}" 吗？`,
      '切换账号',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning'
      }
    );

    // 登出当前账号
    authStore.logout();
    
    // 登录新账号
    await authStore.login({
      username: account.username,
      password: account.password
    });

    ElMessage.success(`已切换到 ${account.name}`);
    
    // 刷新页面以重新加载权限
    window.location.reload();
  } catch (error) {
    if (error !== 'cancel') {
      ElMessage.error('切换失败：' + error.message);
    }
  }
};
</script>

<style scoped>
.permission-test {
  animation: fadeIn 0.4s ease-out;
}

.page-header {
  margin-bottom: 24px;
}

.page-title {
  font-size: 28px;
  font-weight: 700;
  background: var(--gradient-primary);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin: 0 0 8px 0;
}

.page-subtitle {
  font-size: 14px;
  color: #909399;
  margin: 0;
}

.el-card + .el-card {
  margin-top: 20px;
}

.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.header-title {
  font-size: 16px;
  font-weight: 600;
}

.user-info-card :deep(.el-descriptions__label) {
  font-weight: 600;
}

.permissions-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.test-section {
  padding: 16px 0;
}

.test-section h3 {
  font-size: 14px;
  font-weight: 600;
  color: #303133;
  margin: 0 0 16px 0;
}

.validation-test-card .el-alert {
  margin-top: 16px;
}

.switch-account-card {
  margin-bottom: 24px;
}

.account-card {
  width: 180px;
  text-align: center;
  cursor: pointer;
  transition: all 0.3s ease;
}

.account-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 24px rgba(79, 172, 254, 0.2);
}

.account-icon {
  font-size: 48px;
  margin-bottom: 12px;
}

.account-icon.admin {
  filter: drop-shadow(0 2px 8px rgba(255, 193, 7, 0.4));
}

.account-icon.operator {
  filter: drop-shadow(0 2px 8px rgba(79, 172, 254, 0.4));
}

.account-icon.service {
  filter: drop-shadow(0 2px 8px rgba(103, 194, 58, 0.4));
}

.account-title {
  font-size: 16px;
  font-weight: 600;
  color: #303133;
  margin-bottom: 8px;
}

.account-desc {
  font-size: 12px;
  color: #909399;
  margin-bottom: 8px;
}

.account-perms {
  font-size: 12px;
  color: #4facfe;
  font-weight: 600;
}

@keyframes fadeIn {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}
</style>

