const formatter = new Intl.NumberFormat('fr-CM', {
  style: 'currency',
  currency: 'XAF',
  maximumFractionDigits: 0,
});

export default function formatXAF(amount) {
  return formatter.format(amount);
}
