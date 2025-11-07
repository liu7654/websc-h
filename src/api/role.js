import http from './index';

const MOCK_PREFIX = '/mock';
const fetchRoles = () => http.get(`${MOCK_PREFIX}/admin_roles.json`);

export const getRoles = async () => {
  const { data } = await fetchRoles();
  return data.roles;
};

export const updateRole = async payload => {
  await fetchRoles();
  return payload;
};

export const createRole = async payload => {
  await fetchRoles();
  return { ...payload, id: Date.now() };
};
