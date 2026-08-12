import { colors } from '@/shared/colors'
import { MaterialIcons } from '@expo/vector-icons'
import clsx from 'clsx'
import { useRef, useState } from 'react'
import { Control, Controller, FieldValues, Path } from 'react-hook-form'
import {
  TextInput,
  TextInputProps,
  TouchableOpacity,
  View,
} from 'react-native'
import { ErrorMessage } from '../ErrorMessage'

interface AppInputParams<T extends FieldValues> extends TextInputProps {
  control: Control<T>
  name: Path<T>
  leftIconName?: keyof typeof MaterialIcons.glyphMap
  lable?: string
}

export const AppInput = <T extends FieldValues>({
  control,
  name,
  leftIconName,
  secureTextEntry,
  ...rest
}: AppInputParams<T>) => {
  const [isFocused, setIsFocused] = useState(false)
  const [showText, setShowText] = useState(secureTextEntry)
  const inputRef = useRef<TextInput>(null)

  return (
    <Controller
      control={control}
      name={name}
      render={({ field: { onChange, value }, fieldState: { error } }) => (
        <View className="w-full mb-3">
          <View
            className={clsx(
              'flex-row items-center rounded-lg border px-4 py-3 bg-background-primary',
              isFocused ? 'border-green-base' : 'border-border',
            )}
          >
            {leftIconName && (
              <MaterialIcons
                name={leftIconName}
                size={20}
                color={colors.gray[400]}
                style={{ marginRight: 12 }}
              />
            )}
            <TextInput
              value={value}
              onChangeText={onChange}
              placeholderTextColor={colors.gray[400]}
              className="flex-1 text-base text-gray-200"
              onFocus={() => setIsFocused(true)}
              onBlur={() => setIsFocused(false)}
              secureTextEntry={showText}
              ref={inputRef}
              {...rest}
            />
            {secureTextEntry && (
              <TouchableOpacity onPress={() => setShowText((v) => !v)}>
                <MaterialIcons
                  name={showText ? 'visibility' : 'visibility-off'}
                  color={colors.gray[400]}
                  size={20}
                />
              </TouchableOpacity>
            )}
          </View>
          {error && <ErrorMessage>{error.message}</ErrorMessage>}
        </View>
      )}
    />
  )
}
