import http from './index';

const MOCK_PREFIX = '/mock';
const fetchUsers = () => http.get(`${MOCK_PREFIX}/admin_users.json`);

export const getUserList = async ({ keyword = '' } = {}) => {
  const { data } = await fetchUsers();
  const list = data.users.filter(item => item.name.includes(keyword) || item.username.includes(keyword));
  return { list, total: list.length };
};

export const updateUser = async payload => {
  await fetchUsers();
  return { ...payload, updatedAt: new Date().toISOString() };
};

export const createUser = async payload => {
  await fetchUsers();
  return { ...payload, id: Date.now() };
};

export const removeUser = async id => {
  await fetchUsers();
  return { id };
};

export const assignRole = async ({ userId, role }) => {
  await fetchUsers();
  return { userId, role };
};
