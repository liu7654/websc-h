import http from './index';

const MOCK_PREFIX = '/mock';

const fetchAllUsers = () => http.get(`${MOCK_PREFIX}/admin_users.json`, { meta: { public: true } });

export const login = async payload => {
  const { data } = await fetchAllUsers();
  const user = data.users.find(
    item => item.username === payload.username && item.password === payload.password
  );
  if (!user) {
    throw new Error('账号或密码错误');
  }
  return {
    token: `mock-token-${user.id}`,
    user
  };
};

export const register = async payload => {
  const { data } = await fetchAllUsers();
  const exists = data.users.some(item => item.username === payload.username);
  if (exists) {
    throw new Error('账号已存在');
  }
  // 这里只模拟后台响应，不写入本地 JSON。
  return {
    message: '注册成功，等待管理员审核',
    user: { ...payload, id: Date.now() }
  };
};

export const fetchProfile = async id => {
  const { data } = await fetchAllUsers();
  return data.users.find(item => item.id === id);
};
