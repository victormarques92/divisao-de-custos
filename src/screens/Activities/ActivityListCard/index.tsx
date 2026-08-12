import { ActivityListItem } from '@/shared/interfaces/expense-split'
import { colors } from '@/shared/colors'
import { formatDateBR } from '@/shared/utils/date'
import { formatCentsToBRL } from '@/shared/utils/money'
import { MaterialIcons } from '@expo/vector-icons'
import { FC } from 'react'
import { Text, TouchableOpacity, View } from 'react-native'

interface Props {
  activity: ActivityListItem
  onPress: () => void
}

export const ActivityListCard: FC<Props> = ({ activity, onPress }) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.8}
      className="bg-background-secondary border border-border rounded-[10px] p-[17px] mb-2"
    >
      <View className="flex-row items-center justify-between">
        <Text
          className="text-gray-100 text-base font-semibold flex-1 mr-2"
          numberOfLines={1}
        >
          {activity.name}
        </Text>
        <Text className="text-gray-200 text-sm font-medium">
          {formatCentsToBRL(activity.totalAmountInCents)}
        </Text>
      </View>

      <View className="border-t border-border mt-3 pt-4 flex-row items-center gap-3 flex-wrap">
        <View className="flex-row items-center">
          <MaterialIcons name="calendar-today" size={16} color={colors.gray[400]} />
          <Text className="text-gray-400 text-sm ml-2">
            {formatDateBR(activity.activityDate)}
          </Text>
        </View>
        <View className="flex-row items-center">
          <MaterialIcons name="people-outline" size={16} color={colors.gray[400]} />
          <Text className="text-gray-400 text-sm ml-2">
            {activity.participantsAmount} pessoas
          </Text>
        </View>
        <View className="flex-row items-center">
          <MaterialIcons name="attach-money" size={16} color={colors.gray[400]} />
          <Text className="text-gray-400 text-sm ml-2">
            {activity.expensesAmount} despesas
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  )
}
