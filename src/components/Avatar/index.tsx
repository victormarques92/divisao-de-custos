import { getInitials } from '@/shared/utils/initials'
import { FC } from 'react'
import { Text, View } from 'react-native'

interface AvatarProps {
  name: string
  size?: number
}

export const Avatar: FC<AvatarProps> = ({ name, size = 28 }) => {
  return (
    <View
      className="bg-background-tertiary rounded-full items-center justify-center overflow-hidden"
      style={{ width: size, height: size }}
    >
      <Text
        className="text-gray-200 font-semibold text-center"
        style={{ fontSize: size * 0.33 }}
      >
        {getInitials(name)}
      </Text>
    </View>
  )
}
