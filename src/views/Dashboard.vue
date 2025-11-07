<template>
  <div class="dashboard">
    <!-- 页面标题 -->
    <div class="page-header">
      <h1 class="page-title">数据概览</h1>
      <p class="page-subtitle">实时监控系统运行数据</p>
    </div>

    <!-- 统计卡片 -->
    <el-row :gutter="20" class="stat-cards">
      <el-col v-for="(card, index) in statCards" :key="card.label" :xs="12" :md="6">
        <div class="stat-card" :class="`stat-card-${index + 1}`">
          <div class="stat-icon" :class="`icon-${index + 1}`">
            <component :is="card.icon" />
          </div>
          <div class="stat-content">
            <div class="stat-label">{{ card.label }}</div>
            <div class="stat-value">{{ card.value }}</div>
            <div class="stat-desc">{{ card.desc }}</div>
          </div>
          <div class="stat-decoration"></div>
        </div>
      </el-col>
    </el-row>

    <!-- 图表和快捷入口 -->
    <el-row :gutter="20" class="charts-section">
      <el-col :md="16" :sm="24">
        <el-card class="chart-card">
          <template #header>
            <div class="card-header">
              <span class="header-title">📈 销售趋势</span>
              <el-tag size="small" type="info">近7日</el-tag>
            </div>
          </template>
          <DataChart :options="salesChart" />
        </el-card>
      </el-col>
      <el-col :md="8" :sm="24">
        <el-card class="shortcuts-card">
          <template #header>
            <div class="card-header">
              <span class="header-title">⚡ 快捷入口</span>
            </div>
          </template>
          <div class="shortcuts-grid">
            <div class="shortcut-item" @click="goModule('/users')">
              <div class="shortcut-icon icon-users">
                <el-icon><UserFilled /></el-icon>
              </div>
              <span class="shortcut-label">用户管理</span>
            </div>
            <div class="shortcut-item" @click="goModule('/orders')">
              <div class="shortcut-icon icon-orders">
                <el-icon><List /></el-icon>
              </div>
              <span class="shortcut-label">订单管理</span>
            </div>
            <div class="shortcut-item" @click="goModule('/products')">
              <div class="shortcut-icon icon-products">
                <el-icon><Goods /></el-icon>
              </div>
              <span class="shortcut-label">商品管理</span>
            </div>
            <div class="shortcut-item" @click="goModule('/roles')">
              <div class="shortcut-icon icon-roles">
                <el-icon><Lock /></el-icon>
              </div>
              <span class="shortcut-label">角色权限</span>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { computed, onMounted } from 'vue';
import { useRouter } from 'vue-router';
import { UserFilled, List, Goods, Lock, TrendCharts, ShoppingCart, Box, User } from '@element-plus/icons-vue';
import DataChart from '@/components/DataChart.vue';
import { useOrderStore } from '@/store/order';
import { useUserStore } from '@/store/user';
import { useProductStore } from '@/store/product';
import { formatPrice } from '@/utils/format';

const router = useRouter();
const orderStore = useOrderStore();
const userStore = useUserStore();
const productStore = useProductStore();

onMounted(() => {
  orderStore.fetchOrders();
  userStore.fetchUsers();
  productStore.fetchProducts();
});

const statCards = computed(() => {
  const totalSales = orderStore.list.reduce((sum, item) => sum + item.amount, 0);
  return [
    { label: '销售总额', value: `￥${formatPrice(totalSales)}`, desc: '基于所有订单模拟汇总', icon: TrendCharts },
    { label: '订单数量', value: orderStore.list.length, desc: '订单管理模块实时统计', icon: ShoppingCart },
    { label: '商品数量', value: productStore.list.length, desc: '商品库中已上架商品', icon: Box },
    { label: '用户数量', value: userStore.list.length, desc: '管理员 + 普通用户总量', icon: User }
  ];
});

const salesChart = computed(() => {
  const topOrders = orderStore.list.slice(0, 7);
  return {
      tooltip: { 
      trigger: 'axis',
      backgroundColor: 'rgba(255, 255, 255, 0.95)',
      borderColor: '#4facfe',
      borderWidth: 1,
      textStyle: {
        color: '#333'
      }
    },
    grid: {
      left: '3%',
      right: '4%',
      bottom: '3%',
      containLabel: true
    },
    xAxis: {
      type: 'category',
      data: topOrders.map(item => item.orderNo),
      axisLine: {
        lineStyle: {
          color: '#ddd'
        }
      }
    },
    yAxis: { 
      type: 'value',
      axisLine: {
        lineStyle: {
          color: '#ddd'
        }
      }
    },
    series: [
      {
        name: '销售额',
        type: 'line',
        data: topOrders.map(item => item.amount),
        smooth: true,
        lineStyle: {
          width: 3,
          color: {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 1,
            y2: 0,
            colorStops: [
              { offset: 0, color: '#4facfe' },
              { offset: 0.7, color: '#00f2fe' },
              { offset: 1, color: '#667eea' }
            ]
          }
        },
        areaStyle: {
          color: {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              { offset: 0, color: 'rgba(79, 172, 254, 0.35)' },
              { offset: 0.7, color: 'rgba(0, 242, 254, 0.15)' },
              { offset: 1, color: 'rgba(102, 126, 234, 0.05)' }
            ]
          }
        }
      }
    ]
  };
});

const goModule = path => router.push(path);
</script>

<style scoped>
.dashboard {
  animation: fadeIn 0.4s ease-out;
}

/* 页面头部 */
.page-header {
  margin-bottom: 32px;
}

.page-title {
  font-size: 32px;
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

/* 统计卡片 */
.stat-cards {
  margin-bottom: 24px;
}

.stat-card {
  position: relative;
  padding: 24px;
  border-radius: var(--radius-md);
  background: white;
  box-shadow: var(--shadow-sm);
  overflow: hidden;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 16px;
  height: 120px;
}

.stat-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-md);
}

.stat-card::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 4px;
  background: var(--gradient-primary);
}

.stat-card-1::before {
  background: var(--gradient-primary);
}

.stat-card-2::before {
  background: var(--gradient-success);
}

.stat-card-3::before {
  background: var(--gradient-warning);
}

.stat-card-4::before {
  background: var(--gradient-info);
}

.stat-decoration {
  position: absolute;
  right: -20px;
  bottom: -20px;
  width: 100px;
  height: 100px;
  border-radius: 50%;
  opacity: 0.1;
}

.stat-card-1 .stat-decoration {
  background: var(--gradient-primary);
}

.stat-card-2 .stat-decoration {
  background: var(--gradient-success);
}

.stat-card-3 .stat-decoration {
  background: var(--gradient-warning);
}

.stat-card-4 .stat-decoration {
  background: var(--gradient-info);
}

.stat-icon {
  width: 56px;
  height: 56px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 28px;
  color: white;
  flex-shrink: 0;
}

.icon-1 {
  background: var(--gradient-primary);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
}

.icon-2 {
  background: var(--gradient-success);
  box-shadow: 0 4px 12px rgba(79, 172, 254, 0.3);
}

.icon-3 {
  background: var(--gradient-warning);
  box-shadow: 0 4px 12px rgba(250, 112, 154, 0.3);
}

.icon-4 {
  background: var(--gradient-info);
  box-shadow: 0 4px 12px rgba(67, 233, 123, 0.3);
}

.stat-content {
  flex: 1;
  position: relative;
  z-index: 1;
}

.stat-label {
  font-size: 14px;
  color: #909399;
  margin-bottom: 8px;
}

.stat-value {
  font-size: 28px;
  font-weight: 700;
  color: #303133;
  margin-bottom: 4px;
}

.stat-desc {
  font-size: 12px;
  color: #c0c4cc;
}

/* 图表区域 */
.charts-section {
  margin-top: 24px;
}

.chart-card,
.shortcuts-card {
  height: 100%;
}

.card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.header-title {
  font-size: 16px;
  font-weight: 600;
  color: #303133;
}

/* 快捷入口 */
.shortcuts-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 16px;
}

.shortcut-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 12px;
  padding: 20px;
  border-radius: var(--radius-md);
  background: linear-gradient(135deg, rgba(79, 172, 254, 0.06) 0%, rgba(0, 242, 254, 0.04) 70%, rgba(102, 126, 234, 0.03) 100%);
  cursor: pointer;
  transition: all 0.3s ease;
  border: 2px solid transparent;
}

.shortcut-item:hover {
  transform: translateY(-4px);
  border-color: rgba(79, 172, 254, 0.4);
  box-shadow: 0 8px 24px rgba(79, 172, 254, 0.2);
}

.shortcut-icon {
  width: 48px;
  height: 48px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  color: white;
  transition: all 0.3s ease;
}

.shortcut-item:hover .shortcut-icon {
  transform: scale(1.1) rotate(5deg);
}

.icon-users {
  background: var(--gradient-primary);
  box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
}

.icon-orders {
  background: var(--gradient-success);
  box-shadow: 0 4px 12px rgba(79, 172, 254, 0.3);
}

.icon-products {
  background: var(--gradient-warning);
  box-shadow: 0 4px 12px rgba(250, 112, 154, 0.3);
}

.icon-roles {
  background: var(--gradient-info);
  box-shadow: 0 4px 12px rgba(67, 233, 123, 0.3);
}

.shortcut-label {
  font-size: 14px;
  font-weight: 600;
  color: #303133;
}

/* 响应式 */
@media (max-width: 768px) {
  .page-title {
    font-size: 24px;
  }

  .stat-card {
    height: auto;
    flex-direction: column;
    text-align: center;
  }

  .stat-icon {
    width: 48px;
    height: 48px;
    font-size: 24px;
  }

  .stat-value {
    font-size: 24px;
  }

  .shortcuts-grid {
    grid-template-columns: 1fr;
  }
}
</style>
