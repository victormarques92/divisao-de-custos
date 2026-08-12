import { MaterialIcons } from '@expo/vector-icons'
import { FC } from 'react'
import { Text, View } from 'react-native'

interface Props {
  label: string
  value: string
  iconName: keyof typeof MaterialIcons.glyphMap
  iconColor: string
}

export const StatCard: FC<Props> = ({ label, value, iconName, iconColor }) => {
  return (
    <View className="bg-background-tertiary rounded-md p-4 w-[160px] mr-3">
      <MaterialIcons name={iconName} size={22} color={iconColor} />
      <Text className="text-white text-xl font-bold mt-3" numberOfLines={1}>
        {value}
      </Text>
      <Text className="text-gray-700 text-sm mt-1">{label}</Text>
    </View>
  )
}
