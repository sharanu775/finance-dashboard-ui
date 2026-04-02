export function formatINR(amount) {
  return new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(amount);
}

export function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
}

export function getMonthLabel(dateStr) {
  return new Date(dateStr).toLocaleDateString("en-IN", { month: "short", year: "numeric" });
}

export function groupByMonth(transactions) {
  const map = {};
  transactions.forEach((t) => {
    const key = t.date.slice(0, 7);
    if (!map[key]) map[key] = { income: 0, expense: 0 };
    if (t.type === "income") map[key].income += t.amount;
    else map[key].expense += t.amount;
  });
  return Object.entries(map)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([key, val]) => ({ month: key, label: getMonthLabel(key + "-01"), ...val }));
}

export function groupByCategory(transactions) {
  const map = {};
  transactions.filter((t) => t.type === "expense").forEach((t) => {
    map[t.category] = (map[t.category] || 0) + t.amount;
  });
  return Object.entries(map)
    .sort(([, a], [, b]) => b - a)
    .map(([category, amount]) => ({ category, amount }));
}

export function filterTransactions(transactions, filters) {
  return transactions.filter((t) => {
    if (filters.type !== "all" && t.type !== filters.type) return false;
    if (filters.category !== "all" && t.category !== filters.category) return false;
    if (filters.search && !t.description.toLowerCase().includes(filters.search.toLowerCase()) && !t.category.toLowerCase().includes(filters.search.toLowerCase())) return false;
    if (filters.dateFrom && t.date < filters.dateFrom) return false;
    if (filters.dateTo && t.date > filters.dateTo) return false;
    return true;
  });
}

export function sortTransactions(transactions, sortBy) {
  return [...transactions].sort((a, b) => {
    let aVal = a[sortBy.field];
    let bVal = b[sortBy.field];
    if (sortBy.field === "amount") { aVal = Number(aVal); bVal = Number(bVal); }
    if (aVal < bVal) return sortBy.dir === "asc" ? -1 : 1;
    if (aVal > bVal) return sortBy.dir === "asc" ? 1 : -1;
    return 0;
  });
}
