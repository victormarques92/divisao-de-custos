import { Text, View } from 'react-native'
import { FC, PropsWithChildren } from 'react'

export const ErrorMessage: FC<PropsWithChildren> = ({ children }) => {
  return (
    <View className="mt-1">
      <Text className="text-accent-red text-sm">{children}</Text>
    </View>
  )
}
