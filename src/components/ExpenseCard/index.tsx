import { Avatar } from '@/components/Avatar'
import { StatusBadge } from '@/components/StatusBadge'
import { ActivityExpenseInfo } from '@/shared/interfaces/expense-split'
import { formatCentsToBRL } from '@/shared/utils/money'
import { FC } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'

interface ExpenseCardProps {
  expense: ActivityExpenseInfo
  onPress?: () => void
}

export const ExpenseCard: FC<ExpenseCardProps> = ({ expense, onPress }) => {
  const perPerson =
    expense.participants.length > 0
      ? Math.round(expense.amountInCents / expense.participants.length)
      : expense.amountInCents

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      className="bg-background-secondary border border-border rounded-[10px] p-[17px] mb-2"
    >
      <View className="flex-row items-start justify-between">
        <Text className="text-gray-100 text-base font-semibold flex-1 mr-2">
          {expense.name}
        </Text>
        <View className="items-end">
          <Text className="text-gray-200 text-sm font-medium">
            {formatCentsToBRL(expense.amountInCents)}
          </Text>
          <Text className="text-gray-300 text-xs mt-0.5">
            {formatCentsToBRL(perPerson)} / pessoa
          </Text>
        </View>
      </View>

      <View className="border-t border-border mt-3 pt-[13px] flex-row items-end justify-between">
        <View className="flex-row items-center">
          {expense.participants.slice(0, 6).map((participant, index) => (
            <View
              key={participant.id}
              style={{ marginLeft: index === 0 ? 0 : -6 }}
            >
              <Avatar name={participant.name} size={28} />
            </View>
          ))}
        </View>
        <StatusBadge status={expense.paymentStatus} />
      </View>
    </TouchableOpacity>
  )
}
