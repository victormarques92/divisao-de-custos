import { Text, View } from 'react-native'

export const AuthHeader = () => {
  return (
    <View className="items-center justify-center mt-12 mb-8">
      <Text className="text-accent-brand-light text-sm mb-2">Rocketseat</Text>
      <Text className="text-white text-3xl font-bold text-center">
        Divisão de despesas
      </Text>
      <Text className="text-gray-600 text-base mt-2">Gerencie custos em grupo</Text>
    </View>
  )
}
