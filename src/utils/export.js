// 简单的 CSV 导出工具，满足导出预览的需求。
export const exportToCsv = (rows = [], filename = 'export.csv') => {
  if (!rows.length) return;
  const header = Object.keys(rows[0]).join(',');
  const body = rows.map(item => Object.values(item).join(',')).join('\n');
  const csv = `${header}\n${body}`;
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
  URL.revokeObjectURL(link.href);
};
