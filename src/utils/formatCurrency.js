export const formatCurrency = (n) => '$' + (Number.isInteger(n) ? n : n.toFixed(2))
