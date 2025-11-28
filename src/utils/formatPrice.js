export const formatPrice = (value) => {
  if (!value) return 'R$ 0,00';

  const onlyNumbers = value.replace(/\D/g, "");
  const numericValue = Number(onlyNumbers) / 100;

  return numericValue.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
};
