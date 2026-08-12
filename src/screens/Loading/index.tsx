import { useAuthContext } from '@/context/auth.context'
import { colors } from '@/shared/colors'
import { FC, useEffect } from 'react'
import { ActivityIndicator, Text, View } from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

interface Props {
  setLoading: (value: boolean) => void
}

export const Loading: FC<Props> = ({ setLoading }) => {
  const { restoreUserSession, handleLogout } = useAuthContext()

  useEffect(() => {
    ;(async () => {
      try {
        const user = await restoreUserSession()
        if (!user) {
          await handleLogout()
        }
      } catch {
        await handleLogout()
      } finally {
        setLoading(false)
      }
    })()
  }, [])

  return (
    <SafeAreaView className="bg-background-primary items-center justify-center flex-1">
      <View className="items-center">
        <Text className="text-white text-2xl font-bold">Divisão de despesas</Text>
        <ActivityIndicator color={colors.white} className="mt-10" />
      </View>
    </SafeAreaView>
  )
}
