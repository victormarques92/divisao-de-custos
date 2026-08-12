import { useSnackbarContext } from '@/context/snackbar.context'
import { Text, View } from 'react-native'

export const Snackbar = () => {
  const { message, type } = useSnackbarContext()

  if (!message || !type) return <></>

  const bgColor =
    type === 'SUCCESS' ? 'bg-success-low border-green-base' : 'bg-danger-low border-danger-light'

  const textColor = type === 'SUCCESS' ? 'text-success-light' : 'text-danger-light'

  return (
    <View
      className={`absolute bottom-10 self-center w-[90%] min-h-[50px] rounded-xl border ${bgColor} justify-center z-10 p-3`}
    >
      <Text className={`${textColor} text-base font-semibold`}>{message}</Text>
    </View>
  )
}
