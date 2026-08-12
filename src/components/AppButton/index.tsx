import { colors } from '@/shared/colors'
import { MaterialIcons } from '@expo/vector-icons'
import clsx from 'clsx'
import { FC, PropsWithChildren } from 'react'
import { Text, TouchableOpacity, TouchableOpacityProps } from 'react-native'

type AppButtonMode = 'fill' | 'outline' | 'ghost'

interface AppButtonParams extends TouchableOpacityProps {
  mode?: AppButtonMode
  iconName?: keyof typeof MaterialIcons.glyphMap
  widthFull?: boolean
}

export const AppButton: FC<PropsWithChildren<AppButtonParams>> = ({
  children,
  mode = 'fill',
  iconName,
  className,
  widthFull = true,
  ...rest
}) => {
  const isFill = mode === 'fill'
  const isOutline = mode === 'outline'

  return (
    <TouchableOpacity
      {...rest}
      className={clsx(
        'rounded-full px-4 py-3 flex-row items-center justify-center min-h-[48px]',
        widthFull && 'w-full',
        className,
        {
          'bg-green-base border border-green-light': isFill,
          'bg-background-tertiary border border-border-strong': isOutline,
          'bg-transparent': mode === 'ghost',
        },
      )}
    >
      {iconName && (
        <MaterialIcons
          name={iconName}
          size={24}
          color={isFill ? colors['background-primary'] : colors.gray[200]}
          style={{ marginRight: 8 }}
        />
      )}
      <Text
        className={clsx('text-base font-semibold', {
          'text-background-primary': isFill,
          'text-gray-200': !isFill,
        })}
      >
        {children}
      </Text>
    </TouchableOpacity>
  )
}
