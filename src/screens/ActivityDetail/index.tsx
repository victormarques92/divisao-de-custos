import { Avatar } from '@/components/Avatar'
import { ExpenseCard } from '@/components/ExpenseCard'
import { FloatingButton } from '@/components/FloatingButton'
import { PrivateStackParamsList } from '@/routes/PrivateRoutes'
import { colors } from '@/shared/colors'
import { useErrorHandler } from '@/shared/hooks/useErrorHandler'
import { ActivityDetail as ActivityDetailType } from '@/shared/interfaces/expense-split'
import * as activityService from '@/shared/services/activity.service'
import { formatActivityDate } from '@/shared/utils/date'
import { formatCentsToBRL } from '@/shared/utils/money'
import { MaterialIcons } from '@expo/vector-icons'
import {
  NavigationProp,
  RouteProp,
  useFocusEffect,
  useNavigation,
  useRoute,
} from '@react-navigation/native'
import { useCallback, useState } from 'react'
import {
  ActivityIndicator,
  FlatList,
  Text,
  TouchableOpacity,
  View,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

export const ActivityDetail = () => {
  const { params } =
    useRoute<RouteProp<PrivateStackParamsList, 'ActivityDetail'>>()
  const navigation = useNavigation<NavigationProp<PrivateStackParamsList>>()
  const { handleError } = useErrorHandler()

  const [activity, setActivity] = useState<ActivityDetailType | null>(null)
  const [loading, setLoading] = useState(true)

  const load = async () => {
    try {
      const data = await activityService.getActivityDetail(params.activityId)
      setActivity(data)
    } catch (error) {
      handleError(error, 'Falha ao carregar atividade')
    } finally {
      setLoading(false)
    }
  }

  useFocusEffect(
    useCallback(() => {
      setLoading(true)
      load()
    }, [params.activityId]),
  )

  if (loading || !activity) {
    return (
      <SafeAreaView className="flex-1 bg-background-primary items-center justify-center">
        <ActivityIndicator color={colors['green-light']} />
      </SafeAreaView>
    )
  }

  return (
    <SafeAreaView className="flex-1 bg-background-primary" edges={['top']}>
      <FlatList
        data={activity.expenses}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 120 }}
        ListHeaderComponent={
          <View className="pt-10 mb-6">
            <View className="flex-row items-start justify-between">
              <View className="flex-1 mr-2">
                <TouchableOpacity
                  onPress={() => navigation.goBack()}
                  className="mb-3"
                >
                  <Text className="text-green-light text-sm font-medium">
                    {'<- Voltar'}
                  </Text>
                </TouchableOpacity>
                <Text className="text-gray-100 text-xl font-semibold">
                  {activity.name}
                </Text>
                <View className="flex-row items-center mt-0.5">
                  <MaterialIcons
                    name="calendar-today"
                    size={16}
                    color={colors.gray[300]}
                  />
                  <Text className="text-gray-300 text-sm ml-2">
                    {formatActivityDate(activity.activityDate)}
                  </Text>
                </View>
              </View>

              <TouchableOpacity
                onPress={() =>
                  navigation.navigate('ActivityForm', {
                    activityId: activity.id,
                  })
                }
                className="h-12 w-12 rounded-full bg-background-tertiary border border-border-strong items-center justify-center"
              >
                <MaterialIcons name="edit" size={24} color={colors.gray[200]} />
              </TouchableOpacity>
            </View>

            <View className="flex-row items-end justify-between mt-5">
              <View>
                <View className="flex-row items-center">
                  {activity.participants.slice(0, 6).map((participant, index) => (
                    <View
                      key={participant.id}
                      style={{ marginLeft: index === 0 ? 0 : -6 }}
                    >
                      <Avatar name={participant.name} size={28} />
                    </View>
                  ))}
                </View>
                <Text className="text-gray-400 text-sm mt-0.5">
                  {activity.participants.length} participantes
                </Text>
              </View>

              <View className="items-end">
                <Text className="text-green-light text-base font-semibold">
                  {formatCentsToBRL(activity.totalAmountInCents)}
                </Text>
                <Text className="text-gray-400 text-sm">Gastos totais</Text>
              </View>
            </View>

            <View className="flex-row items-center justify-between mt-6 mb-2">
              <Text className="text-gray-200 text-base">Despesas</Text>
              <Text className="text-gray-400 text-sm">
                {activity.expenses.length}
              </Text>
            </View>
          </View>
        }
        renderItem={({ item }) => (
          <ExpenseCard
            expense={item}
            onPress={() =>
              navigation.navigate('ExpenseForm', {
                activityId: activity.id,
                expenseId: item.id,
              })
            }
          />
        )}
        ListEmptyComponent={
          <View className="items-center mt-16">
            <Text className="text-gray-300 text-base text-center px-8">
              Para começar a dividir, registre uma despesa
            </Text>
          </View>
        }
      />

      <FloatingButton
        label="Nova"
        onPress={() =>
          navigation.navigate('ExpenseForm', { activityId: activity.id })
        }
      />
    </SafeAreaView>
  )
}
