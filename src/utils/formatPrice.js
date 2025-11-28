export const formatPrice = (price) => {
  if (!price) return 'R$ 0,00';

  const numericPrice = parseFloat(
    String(price).replace(',', '.')
  );

  if (isNaN(numericPrice)) {
    return 'R$ 0,00';
  }

  return numericPrice.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL'
  });
};
