import { Snackbar } from '@/components/Snackbar'
import { ActivityContextProvider } from '@/context/activity.context'
import { AuthContextProvider } from '@/context/auth.context'
import { BottomSheetProvider } from '@/context/bottomsheet.context'
import { SnackbarContextProvider } from '@/context/snackbar.context'
import {
  Inter_400Regular,
  Inter_500Medium,
  Inter_600SemiBold,
  useFonts as useInter,
} from '@expo-google-fonts/inter'
import {
  Sora_400Regular,
  Sora_600SemiBold,
  Sora_700Bold,
  useFonts as useSora,
} from '@expo-google-fonts/sora'
import { ActivityIndicator, View } from 'react-native'
import { GestureHandlerRootView } from 'react-native-gesture-handler'
import NavigationRoutes from '@/routes'
import { colors } from '@/shared/colors'
import './src/styles/global.css'

export default function App() {
  const [interLoaded] = useInter({
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
  })
  const [soraLoaded] = useSora({
    Sora_400Regular,
    Sora_600SemiBold,
    Sora_700Bold,
  })

  if (!interLoaded || !soraLoaded) {
    return (
      <View className="flex-1 bg-background-primary items-center justify-center">
        <ActivityIndicator color={colors['green-light']} />
      </View>
    )
  }

  return (
    <GestureHandlerRootView className="flex-1">
      <SnackbarContextProvider>
        <AuthContextProvider>
          <ActivityContextProvider>
            <BottomSheetProvider>
              <NavigationRoutes />
              <Snackbar />
            </BottomSheetProvider>
          </ActivityContextProvider>
        </AuthContextProvider>
      </SnackbarContextProvider>
    </GestureHandlerRootView>
  )
}
