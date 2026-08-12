import { BrandLogo } from '@/components/BrandLogo'
import { DismissKeyboardView } from '@/components/DismissKeyboard'
import { View } from 'react-native'
import { RegisterForm } from './RegisterForm'

export const Register = () => {
  return (
    <DismissKeyboardView>
      <View className="flex-1 bg-background-primary">
        <View className="flex-1 items-center justify-center pt-8">
          <BrandLogo size="lg" />
        </View>
        <View className="bg-background-secondary rounded-t-[20px] px-8 pt-10 pb-10">
          <RegisterForm />
        </View>
      </View>
    </DismissKeyboardView>
  )
}
