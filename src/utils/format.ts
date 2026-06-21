export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
  }).format(price)
}

export function cn(...classes: (string | false | undefined)[]): string {
  return classes.filter(Boolean).join(' ')
}
