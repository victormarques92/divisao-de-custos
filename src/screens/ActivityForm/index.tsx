import { AppButton } from '@/components/AppButton'
import { AppInput } from '@/components/AppInput'
import { PrivateStackParamsList } from '@/routes/PrivateRoutes'
import { colors } from '@/shared/colors'
import { useErrorHandler } from '@/shared/hooks/useErrorHandler'
import { useSnackbarContext } from '@/context/snackbar.context'
import * as activityService from '@/shared/services/activity.service'
import * as participantService from '@/shared/services/participant.service'
import { UserListItem } from '@/shared/interfaces/expense-split'
import { toISODate } from '@/shared/utils/date'
import { yupResolver } from '@hookform/resolvers/yup'
import { MaterialIcons } from '@expo/vector-icons'
import { RouteProp, useNavigation, useRoute } from '@react-navigation/native'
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
import DateTimePickerModal from 'react-native-modal-datetime-picker'
import { SafeAreaView } from 'react-native-safe-area-context'
import * as yup from 'yup'
import { format } from 'date-fns'

interface FormParams {
  title: string
  activityDate: Date
}

const schema = yup.object({
  title: yup.string().required('Informe o título').min(3, 'Mínimo de 3 caracteres'),
  activityDate: yup.date().required('Informe a data'),
})

export const ActivityForm = () => {
  const { params } =
    useRoute<RouteProp<PrivateStackParamsList, 'ActivityForm'>>()
  const navigation =
    useNavigation<StackNavigationProp<PrivateStackParamsList>>()
  const { handleError } = useErrorHandler()
  const { notify } = useSnackbarContext()
  const isEditing = !!params.activityId

  const [showDatePicker, setShowDatePicker] = useState(false)
  const [users, setUsers] = useState<UserListItem[]>([])
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [loading, setLoading] = useState(isEditing)

  const {
    control,
    handleSubmit,
    setValue,
    watch,
    formState: { isSubmitting },
  } = useForm<FormParams>({
    defaultValues: {
      title: '',
      activityDate: new Date(),
    },
    resolver: yupResolver(schema),
  })

  const activityDate = watch('activityDate')

  useEffect(() => {
    ;(async () => {
      try {
        if (isEditing && params.activityId) {
          const detail = await activityService.getActivityDetail(
            params.activityId,
          )
          setValue('title', detail.name)
          setValue('activityDate', new Date(detail.activityDate))
          setSelectedIds(detail.participants.map((p) => p.id))
          const listed = await participantService.listUsers(params.activityId)
          setUsers(listed)
        } else {
          const listed = await participantService.listUsers()
          setUsers(listed)
        }
      } catch (error) {
        handleError(error, 'Falha ao carregar formulário')
      } finally {
        setLoading(false)
      }
    })()
  }, [params.activityId])

  const toggleUser = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    )
  }

  const onSubmit = async (form: FormParams) => {
    try {
      if (isEditing && params.activityId) {
        await activityService.updateActivity(params.activityId, {
          title: form.title,
          activityDate: toISODate(form.activityDate),
        })

        const detail = await activityService.getActivityDetail(params.activityId)
        const currentIds = detail.participants.map((p) => p.id)
        const toAdd = selectedIds.filter((id) => !currentIds.includes(id))

        if (toAdd.length > 0) {
          await participantService.addParticipants(params.activityId, toAdd)
        }

        notify({ message: 'Atividade atualizada', messageType: 'SUCCESS' })
        navigation.goBack()
      } else {
        const created = await activityService.createActivity({
          title: form.title,
          activityDate: toISODate(form.activityDate),
        })

        const others = selectedIds.filter(Boolean)
        if (others.length > 0) {
          await participantService.addParticipants(created.id, others)
        }

        notify({ message: 'Atividade criada', messageType: 'SUCCESS' })
        navigation.replace('ActivityDetail', { activityId: created.id })
      }
    } catch (error) {
      handleError(error, 'Falha ao salvar atividade')
    }
  }

  if (loading) {
    return (
      <SafeAreaView className="flex-1 bg-background-primary items-center justify-center">
        <ActivityIndicator color={colors['accent-brand-light']} />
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
          {isEditing ? 'Editar atividade' : 'Nova atividade'}
        </Text>

        <AppInput
          control={control}
          name="title"
          placeholder="Título"
          leftIconName="event"
        />

        <TouchableOpacity
          onPress={() => setShowDatePicker(true)}
          className="border border-border rounded-lg px-4 py-3 bg-background-primary mb-3 flex-row items-center"
        >
          <MaterialIcons
            name="calendar-today"
            size={20}
            color={colors.gray[400]}
            style={{ marginRight: 12 }}
          />
          <Text className="text-gray-200 text-base">
            {format(activityDate || new Date(), 'dd/MM/yyyy')}
          </Text>
        </TouchableOpacity>

        <Controller
          control={control}
          name="activityDate"
          render={({ field: { onChange, value } }) => (
            <DateTimePickerModal
              isVisible={showDatePicker}
              mode="date"
              date={value || new Date()}
              onConfirm={(date) => {
                setShowDatePicker(false)
                onChange(date)
              }}
              onCancel={() => setShowDatePicker(false)}
            />
          )}
        />

        <Text className="text-gray-100 text-lg font-semibold mt-6 mb-3">
          Participantes
        </Text>
        {users.map((user) => {
          const selected = selectedIds.includes(user.id)
          return (
            <TouchableOpacity
              key={user.id}
              onPress={() => toggleUser(user.id)}
              className="flex-row items-center justify-between py-3 border-b border-border"
            >
              <View>
                <Text className="text-gray-100 text-base">{user.name}</Text>
                <Text className="text-gray-400 text-sm">{user.email}</Text>
              </View>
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
