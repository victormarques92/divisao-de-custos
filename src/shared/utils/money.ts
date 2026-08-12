export const formatCentsToBRL = (cents: number) => {
  return (cents / 100).toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  })
}

export const reaisToCents = (value: number) => Math.round(value * 100)
