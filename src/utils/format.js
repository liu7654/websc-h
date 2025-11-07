export const formatPrice = value => {
  if (value === undefined || value === null) return '0.00';
  return Number(value).toLocaleString('zh-CN', { minimumFractionDigits: 2 });
};

export const formatDate = value => {
  if (!value) return '-';
  return new Date(value).toLocaleString('zh-CN');
};
