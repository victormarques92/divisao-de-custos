import { Avatar } from '@/components/Avatar'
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

const MAX_AVATARS = 4

export const ActivityCard: FC<Props> = ({ activity, onPress }) => {
  const extraParticipants = activity.participantsAmount - MAX_AVATARS

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.7}
      className="bg-background-tertiary rounded-md p-5 mb-4"
    >
      <View className="flex-row items-center justify-between">
        <Text className="text-white text-lg font-bold flex-1" numberOfLines={1}>
          {activity.name}
        </Text>
        <MaterialIcons
          name="chevron-right"
          size={24}
          color={colors.gray[700]}
        />
      </View>

      <View className="flex-row items-center mt-2">
        <MaterialIcons
          name="calendar-today"
          size={14}
          color={colors.gray[700]}
        />
        <Text className="text-gray-700 text-sm ml-2">
          {formatDateBR(activity.activityDate)}
        </Text>
      </View>

      <View className="flex-row items-center justify-between mt-4">
        <View className="flex-row items-center">
          {activity.participants.slice(0, MAX_AVATARS).map((participant, index) => (
            <View
              key={participant.id}
              className="border-2 border-background-tertiary rounded-full"
              style={{ marginLeft: index === 0 ? 0 : -10 }}
            >
              <Avatar name={participant.name} size={28} />
            </View>
          ))}
          {extraParticipants > 0 && (
            <View
              className="bg-background-primary rounded-full h-7 w-7 items-center justify-center border-2 border-background-tertiary"
              style={{ marginLeft: -10 }}
            >
              <Text className="text-gray-500 text-xs">+{extraParticipants}</Text>
            </View>
          )}
        </View>

        <Text className="text-accent-brand-light text-lg font-bold">
          {formatCentsToBRL(activity.totalAmountInCents)}
        </Text>
      </View>
    </TouchableOpacity>
  )
}
