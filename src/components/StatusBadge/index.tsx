import { PaymentStatus } from '@/shared/interfaces/expense-split'
import clsx from 'clsx'
import { FC } from 'react'
import { Text, View } from 'react-native'

const labels: Record<PaymentStatus, string> = {
  pending: 'Pendente',
  partial: 'Parcial',
  paid: 'Pago',
}

interface StatusBadgeProps {
  status: PaymentStatus
}

export const StatusBadge: FC<StatusBadgeProps> = ({ status }) => {
  return (
    <View
      className={clsx('px-2 py-1 rounded-lg', {
        'bg-danger-low': status === 'pending',
        'bg-alert-low': status === 'partial',
        'bg-success-low': status === 'paid',
      })}
    >
      <Text
        className={clsx('text-xs text-center', {
          'text-danger-light': status === 'pending',
          'text-alert-light': status === 'partial',
          'text-success-light': status === 'paid',
        })}
      >
        {labels[status]}
      </Text>
    </View>
  )
}
