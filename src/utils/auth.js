const TOKEN_KEY = 'websc_token';
const USER_KEY = 'websc_user';

export const getToken = () => localStorage.getItem(TOKEN_KEY);
export const setToken = token => localStorage.setItem(TOKEN_KEY, token);
export const clearToken = () => localStorage.removeItem(TOKEN_KEY);

export const getLocalUser = () => {
  const raw = localStorage.getItem(USER_KEY);
  return raw ? JSON.parse(raw) : null;
};

export const setLocalUser = user => {
  localStorage.setItem(USER_KEY, JSON.stringify(user));
};

export const clearLocalUser = () => localStorage.removeItem(USER_KEY);
