import { BrandLogo } from '@/components/BrandLogo'
import { useActivityContext } from '@/context/activity.context'
import { useAuthContext } from '@/context/auth.context'
import { colors } from '@/shared/colors'
import { useErrorHandler } from '@/shared/hooks/useErrorHandler'
import { formatCentsToBRL } from '@/shared/utils/money'
import { MaterialIcons } from '@expo/vector-icons'
import { useFocusEffect } from '@react-navigation/native'
import { useCallback, useState } from 'react'
import {
  ActivityIndicator,
  RefreshControl,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

export const Summary = () => {
  const { statistics, loadStatistics, loadActivities } = useActivityContext()
  const { handleLogout } = useAuthContext()
  const { handleError } = useErrorHandler()
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)

  const fetchData = async () => {
    try {
      await Promise.all([loadStatistics(), loadActivities()])
    } catch (error) {
      handleError(error, 'Falha ao carregar resumo')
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

  const paid = statistics?.amountPaidInCents ?? 0
  const toPay = statistics?.amountToPayInCents ?? 0
  const total = statistics?.totalExpensesAmountInCents ?? 0

  return (
    <SafeAreaView className="flex-1 bg-background-primary" edges={['top']}>
      <ScrollView
        contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 40 }}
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
      >
        <View className="pt-10 flex-row items-center justify-between">
          <BrandLogo size="sm" />
          <TouchableOpacity onPress={handleLogout}>
            <MaterialIcons name="logout" size={20} color={colors.gray[400]} />
          </TouchableOpacity>
        </View>

        <Text className="text-gray-100 text-xl font-semibold mt-4">Resumo</Text>
        <Text className="text-gray-300 text-base mt-1 mb-4">
          Acompanhe as informações principais sobre suas atividades
        </Text>

        {loading ? (
          <ActivityIndicator color={colors['green-light']} className="mt-10" />
        ) : (
          <>
            <Text className="text-gray-100 text-sm font-medium mb-3">
              Minhas contas
            </Text>

            <View className="bg-background-primary border border-border rounded-[10px] p-[17px] flex-row items-center mb-3">
              <View className="bg-success-low rounded-lg p-4 mr-4">
                <MaterialIcons
                  name="check-circle-outline"
                  size={16}
                  color={colors['success-light']}
                />
              </View>
              <View className="flex-1">
                <Text className="text-gray-200 text-xl font-bold">
                  <Text className="text-sm font-semibold">R$ </Text>
                  {formatCentsToBRL(paid).replace('R$\u00a0', '').replace('R$ ', '')}
                </Text>
                <Text className="text-gray-300 text-sm mt-0.5">
                  Pago em{' '}
                  <Text className="font-bold">
                    {statistics?.paidExpensesCount ?? 0} despesas
                  </Text>
                </Text>
              </View>
            </View>

            <View className="bg-background-primary border border-border rounded-[10px] p-[17px] flex-row items-center mb-6">
              <View className="bg-danger-low rounded-lg p-4 mr-4">
                <MaterialIcons
                  name="error-outline"
                  size={16}
                  color={colors['danger-light']}
                />
              </View>
              <View className="flex-1">
                <Text className="text-gray-200 text-xl font-bold">
                  <Text className="text-sm font-semibold">R$ </Text>
                  {formatCentsToBRL(toPay).replace('R$\u00a0', '').replace('R$ ', '')}
                </Text>
                <Text className="text-gray-300 text-sm mt-0.5">
                  Pendente em{' '}
                  <Text className="font-bold">
                    {statistics?.expensesToPayCount ?? 0} despesas
                  </Text>
                </Text>
              </View>
            </View>

            <Text className="text-gray-100 text-sm font-medium mb-3">
              Informações gerais
            </Text>

            <View className="bg-background-primary border border-border rounded-[10px] p-[17px] flex-row items-center mb-3">
              <View className="bg-background-secondary rounded-lg p-4 mr-4">
                <MaterialIcons
                  name="pie-chart-outline"
                  size={16}
                  color={colors['green-light']}
                />
              </View>
              <View className="flex-1">
                <Text className="text-gray-200 text-xl font-bold">
                  <Text className="text-sm font-semibold">R$ </Text>
                  {formatCentsToBRL(total).replace('R$\u00a0', '').replace('R$ ', '')}
                </Text>
                <Text className="text-gray-300 text-sm">Total de despesas</Text>
              </View>
            </View>

            <View className="flex-row gap-2">
              <View className="flex-1 bg-background-primary border border-border rounded-[10px] p-[13px]">
                <MaterialIcons
                  name="format-list-bulleted"
                  size={16}
                  color={colors['green-light']}
                  style={{ position: 'absolute', right: 8, top: 8 }}
                />
                <Text className="text-gray-200 text-xl font-bold">
                  {String(statistics?.activitiesCount ?? 0).padStart(2, '0')}
                </Text>
                <Text className="text-gray-300 text-xs mt-1">Atividades</Text>
              </View>

              <View className="flex-1 bg-background-primary border border-border rounded-[10px] p-[13px]">
                <MaterialIcons
                  name="attach-money"
                  size={16}
                  color={colors['green-light']}
                  style={{ position: 'absolute', right: 8, top: 8 }}
                />
                <Text className="text-gray-200 text-xl font-bold">
                  {statistics?.expensesCount ?? 0}
                </Text>
                <Text className="text-gray-300 text-xs mt-1">Despesas</Text>
              </View>

              <View className="flex-1 bg-background-primary border border-border rounded-[10px] p-[13px]">
                <MaterialIcons
                  name="people-outline"
                  size={16}
                  color={colors['green-light']}
                  style={{ position: 'absolute', right: 8, top: 8 }}
                />
                <Text className="text-gray-200 text-xl font-bold">
                  {statistics?.uniqueParticipantsCount ?? 0}
                </Text>
                <Text className="text-gray-300 text-xs mt-1">Participantes</Text>
              </View>
            </View>
          </>
        )}
      </ScrollView>
    </SafeAreaView>
  )
}
