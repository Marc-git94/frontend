export const formatPrice = (price) =>
  new Intl.NumberFormat('ca-ES', { style: 'currency', currency: 'EUR' }).format(price)
