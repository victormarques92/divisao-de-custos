import { colors } from '@/shared/colors'
import { MaterialIcons } from '@expo/vector-icons'
import { FC, PropsWithChildren } from 'react'
import { Text, TouchableOpacity, TouchableOpacityProps } from 'react-native'

interface FloatingButtonProps extends TouchableOpacityProps {
  label?: string
}

export const FloatingButton: FC<PropsWithChildren<FloatingButtonProps>> = ({
  children,
  label,
  ...rest
}) => {
  return (
    <TouchableOpacity
      {...rest}
      activeOpacity={0.9}
      className="absolute bottom-6 right-6 bg-green-base border border-green-light rounded-full px-4 py-3 flex-row items-center shadow-lg"
      style={{
        shadowColor: '#000',
        shadowOpacity: 0.8,
        shadowRadius: 12,
        shadowOffset: { width: 0, height: 2 },
        elevation: 8,
      }}
    >
      <MaterialIcons
        name="add"
        size={24}
        color={colors['background-primary']}
      />
      <Text className="text-background-primary text-base font-semibold ml-2">
        {label ?? children}
      </Text>
    </TouchableOpacity>
  )
}
