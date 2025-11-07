import axios from 'axios';

const http = axios.create({
  baseURL: '/',
  timeout: 8000
});

// 请求拦截：统一注入 token 并校验权限。
http.interceptors.request.use(
  config => {
    const token = localStorage.getItem('websc_token');
    const isPublic = config?.meta?.public;

    if (!isPublic && !token) {
      return Promise.reject(new Error('401 未登录或已过期'));
    }

    if (token) {
      config.headers = config.headers || {};
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  error => Promise.reject(error)
);

http.interceptors.response.use(
  response => response,
  error => Promise.reject(error)
);

export default http;
