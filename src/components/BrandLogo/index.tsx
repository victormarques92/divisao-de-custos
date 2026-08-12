import { colors } from '@/shared/colors'
import { Text, View } from 'react-native'
import Svg, { Path } from 'react-native-svg'

interface BrandLogoProps {
  size?: 'sm' | 'lg'
}

export const BrandLogo = ({ size = 'sm' }: BrandLogoProps) => {
  const iconSize = size === 'lg' ? 64 : 17
  const textSize = size === 'lg' ? 'text-lg' : 'text-[18px]'

  return (
    <View className="flex-row items-center justify-center" style={{ gap: 8 }}>
      <Svg width={iconSize} height={iconSize} viewBox="0 0 64 64" fill="none">
        <Path
          d="M9.5 2.5C14 2.5 22 8 22 18.5C22 29 14 34.5 9.5 34.5C5 34.5 2.5 29 2.5 18.5C2.5 8 5 2.5 9.5 2.5Z"
          fill={colors['green-base']}
        />
        <Path
          d="M18.5 2.5C23 2.5 31 8 31 18.5C31 22 29.5 25 27 27"
          stroke={colors['green-light']}
          strokeWidth="8"
          strokeLinecap="round"
          fill="none"
        />
        <Path
          d="M41.5 61.5C37 61.5 29 56 29 45.5C29 35 37 29.5 41.5 29.5C46 29.5 48.5 35 48.5 45.5C48.5 56 46 61.5 41.5 61.5Z"
          fill={colors['green-base']}
        />
        <Path
          d="M32.5 61.5C28 61.5 20 56 20 45.5C20 42 21.5 39 24 37"
          stroke={colors['green-light']}
          strokeWidth="8"
          strokeLinecap="round"
          fill="none"
        />
        <Path
          d="M40 32.5C42.5 30 45 29 48.5 29"
          stroke={colors['green-light']}
          strokeWidth="6"
          strokeLinecap="round"
        />
        <Path
          d="M12 32C14.5 34.5 17 35.5 20.5 35.5"
          stroke={colors['green-light']}
          strokeWidth="6"
          strokeLinecap="round"
        />
      </Svg>
      <Text className={`${textSize} tracking-[-0.36px]`}>
        <Text className="font-bold text-green-base">TaskCost</Text>
        <Text className="font-normal text-green-light"> Split</Text>
      </Text>
    </View>
  )
}
