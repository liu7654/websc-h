import http from './index';

const MOCK_PREFIX = '/mock';

export const getLogs = async () => {
  const { data } = await http.get(`${MOCK_PREFIX}/admin_logs.json`);
  return data.logs;
};
