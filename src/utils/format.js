// Regex grouping instead of toLocaleString so output is identical on every JS engine.
export const formatRupees = (amount) => `Rs ${String(amount).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`;
