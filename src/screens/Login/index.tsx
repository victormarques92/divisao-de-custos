import { BrandLogo } from '@/components/BrandLogo'
import { DismissKeyboardView } from '@/components/DismissKeyboard'
import { View } from 'react-native'
import { LoginForm } from './LoginForm'

export type PublicStackParamsList = {
  Login: undefined
  Register: undefined
}

export const Login = () => {
  return (
    <DismissKeyboardView>
      <View className="flex-1 bg-background-primary">
        <View className="flex-1 items-center justify-center">
          <BrandLogo size="lg" />
        </View>
        <View className="bg-background-secondary rounded-t-[20px] px-8 pt-10 pb-10">
          <LoginForm />
        </View>
      </View>
    </DismissKeyboardView>
  )
}
