import { AppButton } from '@/components/AppButton'
import { AppInput } from '@/components/AppInput'
import { useAuthContext } from '@/context/auth.context'
import { PublicStackParamsList } from '@/routes/PublicRoutes'
import { colors } from '@/shared/colors'
import { useErrorHandler } from '@/shared/hooks/useErrorHandler'
import { yupResolver } from '@hookform/resolvers/yup'
import { NavigationProp, useNavigation } from '@react-navigation/native'
import { useForm } from 'react-hook-form'
import { ActivityIndicator, Text, View } from 'react-native'
import { schema } from './schema'

export interface FormLoginParams {
  email: string
  password: string
}

export const LoginForm = () => {
  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<FormLoginParams>({
    defaultValues: { email: '', password: '' },
    resolver: yupResolver(schema),
  })

  const { handleAuthenticate } = useAuthContext()
  const { handleError } = useErrorHandler()
  const navigation = useNavigation<NavigationProp<PublicStackParamsList>>()

  const onSubmit = async (userData: FormLoginParams) => {
    try {
      await handleAuthenticate(userData)
    } catch (error) {
      handleError(error, 'Falha ao entrar na conta')
    }
  }

  return (
    <View className="gap-8">
      <Text className="text-gray-100 text-xl font-semibold text-center">
        Entre no app
      </Text>

      <View>
        <AppInput
          control={control}
          name="email"
          placeholder="E-mail"
          leftIconName="mail-outline"
          autoCapitalize="none"
          keyboardType="email-address"
        />
        <AppInput
          control={control}
          name="password"
          placeholder="Senha"
          leftIconName="lock-outline"
          secureTextEntry
        />
      </View>

      <AppButton onPress={handleSubmit(onSubmit)}>
        {isSubmitting ? (
          <ActivityIndicator color={colors['background-primary']} />
        ) : (
          'Entrar'
        )}
      </AppButton>

      <View className="border-t border-border pt-8 items-center gap-4">
        <Text className="text-gray-200 text-sm text-center">
          Ainda não tem cadastro?
        </Text>
        <AppButton mode="outline" onPress={() => navigation.navigate('Register')}>
          Criar conta
        </AppButton>
      </View>
    </View>
  )
}
