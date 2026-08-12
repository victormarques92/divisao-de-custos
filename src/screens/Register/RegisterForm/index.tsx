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

export interface FormRegisterParams {
  name: string
  email: string
  password: string
  confirmPassword?: string
}

export const RegisterForm = () => {
  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<FormRegisterParams>({
    defaultValues: { name: '', email: '', password: '' },
    resolver: yupResolver(schema),
  })

  const { handleRegister } = useAuthContext()
  const { handleError } = useErrorHandler()
  const navigation = useNavigation<NavigationProp<PublicStackParamsList>>()

  const onSubmit = async (userData: FormRegisterParams) => {
    try {
      await handleRegister({
        ...userData,
        confirmPassword: userData.password,
      })
    } catch (error) {
      handleError(error, 'Falha ao cadastrar usuário')
    }
  }

  return (
    <View className="gap-8">
      <Text className="text-gray-100 text-xl font-semibold text-center">
        Crie sua conta
      </Text>

      <View>
        <AppInput
          control={control}
          name="name"
          placeholder="Nome"
          leftIconName="person-outline"
        />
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
          'Cadastrar'
        )}
      </AppButton>

      <View className="border-t border-border pt-8 items-center gap-4">
        <Text className="text-gray-200 text-sm text-center">
          Já tem cadastro?
        </Text>
        <AppButton mode="outline" onPress={() => navigation.navigate('Login')}>
          Entrar na conta
        </AppButton>
      </View>
    </View>
  )
}
