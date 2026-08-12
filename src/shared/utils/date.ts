import { format, parseISO } from 'date-fns'
import { ptBR } from 'date-fns/locale'

export const formatActivityDate = (value: string | Date) => {
  const date = typeof value === 'string' ? parseISO(value) : value
  return format(date, 'dd/MM/yy', { locale: ptBR })
}

export const formatDateBR = formatActivityDate

export const toISODate = (date: Date) => date.toISOString()
