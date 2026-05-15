// Utility helpers used across the entire application.

export function formatCurrency(value, symbol = '₹') {
  if (value === null || value === undefined) return `${symbol}0`;
  return `${symbol}${Number(value).toLocaleString('en-IN', { minimumFractionDigits: 0, maximumFractionDigits: 2 })}`;
}

export function formatNumber(n) {
  if (n === null || n === undefined) return '0';
  return Number(n).toLocaleString('en-IN');
}

export function cn(...classes) {
  return classes.filter(Boolean).join(' ');
}

export function generateId() {
  return 'PRD-' + Date.now().toString(36).toUpperCase() + Math.random().toString(36).substr(2, 4).toUpperCase();
}

export function generateSKU(category) {
  const prefix = (category || 'GEN').substring(0, 3).toUpperCase();
  return `SKU-${prefix}-${Date.now().toString(36).toUpperCase().substr(-4)}`;
}

export function debounce(fn, delay) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

export function exportCSV(data, filename) {
  if (!data.length) return;
  const headers = Object.keys(data[0]);
  const csv = [
    headers.join(','),
    ...data.map(row => headers.map(h => {
      let cell = row[h];
      if (cell === null || cell === undefined) cell = '';
      cell = String(cell).replace(/"/g, '""');
      return `"${cell}"`;
    }).join(','))
  ].join('\n');
  const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
  URL.revokeObjectURL(link.href);
}

export function exportJSON(data, filename) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = filename;
  link.click();
  URL.revokeObjectURL(link.href);
}

export function getStockStatus(product, threshold = 20) {
  if (product.stockQuantity <= 0) return 'Out of Stock';
  if (product.stockQuantity <= (product.reorderLevel || threshold)) return 'Low Stock';
  if (product.stockQuantity >= (product.maxStockLevel || 999)) return 'Overstock';
  return 'In Stock';
}

export function getStockStatusColor(status) {
  switch (status) {
    case 'Out of Stock': return 'bg-red-500/15 text-red-400 border-red-500/30';
    case 'Low Stock': return 'bg-amber-500/15 text-amber-400 border-amber-500/30';
    case 'Overstock': return 'bg-blue-500/15 text-blue-400 border-blue-500/30';
    default: return 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30';
  }
}

export function daysSince(dateStr) {
  return Math.floor((Date.now() - new Date(dateStr).getTime()) / 86400000);
}
