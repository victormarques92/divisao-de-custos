import { AppButton } from '@/components/AppButton'
import { AppInput } from '@/components/AppInput'
import { useSnackbarContext } from '@/context/snackbar.context'
import { PrivateStackParamsList } from '@/routes/PrivateRoutes'
import { colors } from '@/shared/colors'
import { ParticipantInfo } from '@/shared/interfaces/expense-split'
import { useErrorHandler } from '@/shared/hooks/useErrorHandler'
import * as activityService from '@/shared/services/activity.service'
import * as expenseService from '@/shared/services/expense.service'
import { reaisToCents } from '@/shared/utils/money'
import { yupResolver } from '@hookform/resolvers/yup'
import {
  RouteProp,
  useNavigation,
  useRoute,
} from '@react-navigation/native'
import { StackNavigationProp } from '@react-navigation/stack'
import { useEffect, useState } from 'react'
import { Controller, useForm } from 'react-hook-form'
import {
  ActivityIndicator,
  ScrollView,
  Text,
  TouchableOpacity,
  View,
} from 'react-native'
import CurrencyInput from 'react-native-currency-input'
import { SafeAreaView } from 'react-native-safe-area-context'
import * as yup from 'yup'

interface FormParams {
  title: string
  amount: number
}

const schema = yup.object({
  title: yup
    .string()
    .required('Informe o título')
    .min(3, 'Mínimo de 3 caracteres'),
  amount: yup
    .number()
    .required('Informe o valor')
    .moreThan(0, 'Valor inválido'),
})

export const ExpenseForm = () => {
  const navigation =
    useNavigation<StackNavigationProp<PrivateStackParamsList>>()
  const { params } =
    useRoute<RouteProp<PrivateStackParamsList, 'ExpenseForm'>>()
  const { handleError } = useErrorHandler()
  const { notify } = useSnackbarContext()
  const isEditing = !!params.expenseId

  const [participants, setParticipants] = useState<ParticipantInfo[]>([])
  const [payerId, setPayerId] = useState<string | null>(null)
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [participantsError, setParticipantsError] = useState<string | null>(
    null,
  )
  const [loading, setLoading] = useState(true)

  const {
    control,
    handleSubmit,
    setValue,
    formState: { isSubmitting, errors },
  } = useForm<FormParams>({
    defaultValues: {
      title: '',
      amount: 0,
    },
    resolver: yupResolver(schema),
  })

  useEffect(() => {
    ;(async () => {
      try {
        const activity = await activityService.getActivityDetail(
          params.activityId,
        )
        setParticipants(activity.participants)

        if (isEditing && params.expenseId) {
          const expense = await expenseService.getExpenseDetail(
            params.expenseId,
          )
          setValue('title', expense.name)
          setValue('amount', expense.amountInCents / 100)
          setPayerId(expense.payer?.userId ?? null)
          setSelectedIds(expense.participants.map((p) => p.userId))
        } else {
          setSelectedIds(activity.participants.map((p) => p.id))
        }
      } catch (error) {
        handleError(error, 'Falha ao carregar despesa')
      } finally {
        setLoading(false)
      }
    })()
  }, [params.activityId, params.expenseId])

  const toggleParticipant = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    )
    setParticipantsError(null)
  }

  const onSubmit = async (form: FormParams) => {
    if (selectedIds.length === 0) {
      setParticipantsError('Selecione ao menos um participante')
      return
    }

    try {
      const payload = {
        title: form.title,
        amountInCents: reaisToCents(form.amount),
        payerId,
        participantsIds: selectedIds,
      }

      if (isEditing && params.expenseId) {
        await expenseService.updateExpense(params.expenseId, payload)
        notify({ message: 'Despesa atualizada', messageType: 'SUCCESS' })
      } else {
        await expenseService.createExpense(params.activityId, payload)
        notify({ message: 'Despesa criada', messageType: 'SUCCESS' })
      }

      navigation.goBack()
    } catch (error) {
      handleError(error, 'Falha ao salvar despesa')
    }
  }

  if (loading) {
    return (
      <SafeAreaView className="flex-1 bg-background-primary items-center justify-center">
        <ActivityIndicator color={colors['green-light']} />
      </SafeAreaView>
    )
  }

  return (
    <SafeAreaView className="flex-1 bg-background-primary">
      <ScrollView
        className="flex-1 px-6"
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        <Text className="text-gray-100 text-xl font-semibold mt-4 mb-4">
          {isEditing ? 'Editar despesa' : 'Nova despesa'}
        </Text>

        <AppInput
          control={control}
          name="title"
          placeholder="Título"
          leftIconName="receipt-long"
        />

        <Text className="text-gray-400 text-sm mb-2">Valor</Text>
        <Controller
          control={control}
          name="amount"
          render={({ field: { onChange, value } }) => (
            <CurrencyInput
              value={value}
              onChangeValue={(v) => onChange(v ?? 0)}
              prefix="R$ "
              delimiter="."
              separator=","
              precision={2}
              className="border border-border rounded-lg px-4 py-3 bg-background-primary text-gray-200 text-base mb-3"
              placeholderTextColor={colors.gray[400]}
            />
          )}
        />
        {errors.amount && (
          <Text className="text-danger-light text-sm mt-1 mb-2">
            {errors.amount.message}
          </Text>
        )}

        <Text className="text-gray-100 text-lg font-semibold mt-4 mb-3">
          Pagador
        </Text>
        {participants.map((participant) => {
          const selected = payerId === participant.id
          return (
            <TouchableOpacity
              key={`payer-${participant.id}`}
              onPress={() => setPayerId(selected ? null : participant.id)}
              className="flex-row items-center justify-between py-3 border-b border-border"
            >
              <Text className="text-gray-100 text-base">{participant.name}</Text>
              <View
                className={`h-5 w-5 rounded-full border ${
                  selected
                    ? 'bg-green-base border-green-base'
                    : 'border-gray-400'
                }`}
              />
            </TouchableOpacity>
          )
        })}

        <Text className="text-gray-100 text-lg font-semibold mt-6 mb-3">
          Quem divide
        </Text>
        {participants.map((participant) => {
          const selected = selectedIds.includes(participant.id)
          return (
            <TouchableOpacity
              key={`part-${participant.id}`}
              onPress={() => toggleParticipant(participant.id)}
              className="flex-row items-center justify-between py-3 border-b border-border"
            >
              <Text className="text-gray-100 text-base">{participant.name}</Text>
              <View
                className={`h-6 w-6 rounded-md border items-center justify-center ${
                  selected
                    ? 'bg-green-base border-green-base'
                    : 'border-gray-400'
                }`}
              >
                {selected && (
                  <Text className="text-background-primary text-xs">✓</Text>
                )}
              </View>
            </TouchableOpacity>
          )
        })}
        {participantsError && (
          <Text className="text-danger-light text-sm mt-1">
            {participantsError}
          </Text>
        )}

        <AppButton className="mt-8" onPress={handleSubmit(onSubmit)}>
          {isSubmitting ? (
            <ActivityIndicator color={colors['background-primary']} />
          ) : (
            'Salvar'
          )}
        </AppButton>

        <AppButton
          className="mt-4"
          mode="outline"
          onPress={() => navigation.goBack()}
        >
          Cancelar
        </AppButton>
      </ScrollView>
    </SafeAreaView>
  )
}
