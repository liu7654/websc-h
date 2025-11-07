import http from './index';

const MOCK_PREFIX = '/mock';
const fetchOrders = () => http.get(`${MOCK_PREFIX}/admin_orders.json`);

export const getOrderList = async ({ status, keyword } = {}) => {
  const { data } = await fetchOrders();
  let list = data.orders;
  if (status) list = list.filter(item => item.status === status);
  if (keyword) list = list.filter(item => item.orderNo.includes(keyword));
  return { list, total: list.length };
};

export const getOrderDetail = async id => {
  const { data } = await fetchOrders();
  return data.orders.find(item => item.id === id);
};

export const updateOrderStatus = async ({ id, status }) => {
  await fetchOrders();
  return { id, status };
};
