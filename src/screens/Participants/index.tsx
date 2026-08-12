import { Avatar } from '@/components/Avatar'
import { BrandLogo } from '@/components/BrandLogo'
import { useAuthContext } from '@/context/auth.context'
import { colors } from '@/shared/colors'
import { useErrorHandler } from '@/shared/hooks/useErrorHandler'
import * as balanceService from '@/shared/services/balance.service'
import { useFocusEffect } from '@react-navigation/native'
import { useCallback, useState } from 'react'
import {
  ActivityIndicator,
  FlatList,
  RefreshControl,
  Text,
  View,
} from 'react-native'
import { SafeAreaView } from 'react-native-safe-area-context'

type ParticipantRow = {
  id: string
  name: string
  activitiesCount: number
}

export const Participants = () => {
  const { user } = useAuthContext()
  const { handleError } = useErrorHandler()
  const [rows, setRows] = useState<ParticipantRow[]>([])
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)

  const load = async () => {
    if (!user?.id) return
    try {
      const data = await balanceService.getUserGlobalBalance(user.id)
      const map = new Map<string, ParticipantRow>()

      data.compensatedDebts.forEach((item) => {
        map.set(item.creditorId, {
          id: item.creditorId,
          name: item.creditorName,
          activitiesCount: item.activitiesCount,
        })
      })

      data.compensatedCredits.forEach((item) => {
        const existing = map.get(item.debtorId)
        map.set(item.debtorId, {
          id: item.debtorId,
          name: item.debtorName,
          activitiesCount:
            (existing?.activitiesCount ?? 0) + item.activitiesCount,
        })
      })

      setRows(Array.from(map.values()))
    } catch (error) {
      handleError(error, 'Falha ao carregar participantes')
    }
  }

  useFocusEffect(
    useCallback(() => {
      ;(async () => {
        setLoading(true)
        await load()
        setLoading(false)
      })()
    }, [user?.id]),
  )

  return (
    <SafeAreaView className="flex-1 bg-background-primary" edges={['top']}>
      <FlatList
        data={rows}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingHorizontal: 24, paddingBottom: 40 }}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={async () => {
              setRefreshing(true)
              await load()
              setRefreshing(false)
            }}
            tintColor={colors.white}
          />
        }
        ListHeaderComponent={
          <View className="pt-10 pb-4">
            <BrandLogo size="sm" />
            <Text className="text-gray-100 text-xl font-semibold mt-4">
              Participantes
            </Text>
            <Text className="text-gray-300 text-base mt-1">
              Pessoas com quem você já dividiu tarefas
            </Text>
            {loading && (
              <ActivityIndicator
                color={colors['green-light']}
                className="mt-8"
              />
            )}
          </View>
        }
        renderItem={({ item }) => (
          <View className="bg-background-primary border border-border rounded-[10px] p-[13px] flex-row items-center mb-2">
            <Avatar name={item.name} size={42} />
            <View className="ml-4 flex-1">
              <Text className="text-gray-100 text-base font-semibold">
                {item.name}
              </Text>
              <Text className="text-gray-400 text-sm mt-0.5">
                Em {item.activitiesCount}{' '}
                {item.activitiesCount === 1 ? 'atividade' : 'atividades'}
              </Text>
            </View>
          </View>
        )}
        ListEmptyComponent={
          !loading ? (
            <Text className="text-gray-300 text-base text-center mt-16 px-6">
              Você ainda não adicionou participantes em atividades
            </Text>
          ) : null
        }
      />
    </SafeAreaView>
  )
}
