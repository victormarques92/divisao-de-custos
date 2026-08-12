import { BrandLogo } from '@/components/BrandLogo'
import { FloatingButton } from '@/components/FloatingButton'
import { useActivityContext } from '@/context/activity.context'
import { PrivateStackParamsList } from '@/routes/PrivateRoutes'
import { colors } from '@/shared/colors'
import { useErrorHandler } from '@/shared/hooks/useErrorHandler'
import { NavigationProp, useFocusEffect, useNavigation } from '@react-navigation/native'
import { useCallback, useState } from 'react'
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  Text,
  View,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'
import { ActivityListCard } from './ActivityListCard'

export const Activities = () => {
  const { activities, loadActivities } = useActivityContext()
  const { handleError } = useErrorHandler()
  const navigation = useNavigation<NavigationProp<PrivateStackParamsList>>()
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)

  const fetchData = async () => {
    try {
      await loadActivities()
    } catch (error) {
      handleError(error, 'Falha ao buscar atividades')
    }
  }

  useFocusEffect(
    useCallback(() => {
      ;(async () => {
        setLoading(true)
        await fetchData()
        setLoading(false)
      })()
    }, []),
  )

  return (
    <SafeAreaView className="flex-1 bg-background-primary" edges={['top']}>
      <FlatList
        data={activities}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 120 }}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={async () => {
              setRefreshing(true)
              await fetchData()
              setRefreshing(false)
            }}
            tintColor={colors.white}
          />
        }
        ListHeaderComponent={
          <View className="pt-10 pb-4">
            <BrandLogo size="sm" />
            <Text className="text-gray-100 text-xl font-semibold mt-4">
              Atividades
            </Text>
            <Text className="text-gray-300 text-base mt-1">
              Organize suas despesas divididas
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <ActivityListCard
            activity={item}
            onPress={() =>
              navigation.navigate('ActivityDetail', { activityId: item.id })
            }
          />
        )}
        ListEmptyComponent={
          !loading ? (
            <View className="items-center mt-20 px-8">
              <Text className="text-gray-300 text-base text-center">
                Você ainda não tem atividades criadas
              </Text>
            </View>
          ) : (
            <ActivityIndicator
              color={colors['green-light']}
              className="mt-20"
            />
          )
        }
      />

      <FloatingButton
        label="Criar"
        onPress={() => navigation.navigate('ActivityForm', {})}
      />
    </SafeAreaView>
  )
}
