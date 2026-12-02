export const pad2 = (n: number) => String(n).padStart(2, '0')

export const formatNumber = (n: number) => n.toLocaleString('en-GB', { maximumFractionDigits: 1 })

export const formatDate = (iso: string) =>
  new Date(iso + 'T12:00:00').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
