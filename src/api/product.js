import http from './index';

const MOCK_PREFIX = '/mock';
const fetchProducts = () => http.get(`${MOCK_PREFIX}/admin_products.json`);

export const getProductList = async ({ keyword = '' } = {}) => {
  const { data } = await fetchProducts();
  const list = data.products.filter(item => item.name.includes(keyword));
  return { list, total: list.length };
};

export const updateProduct = async payload => {
  await fetchProducts();
  return { ...payload };
};

export const createProduct = async payload => {
  await fetchProducts();
  return { ...payload, id: Date.now() };
};

export const toggleProductStatus = async ({ id, status }) => {
  await fetchProducts();
  return { id, status };
};
