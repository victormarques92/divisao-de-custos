import { Participants } from '@/screens/Participants'
import { Summary } from '@/screens/Summary'
import { Activities } from '@/screens/Activities'
import { colors } from '@/shared/colors'
import { MaterialIcons } from '@expo/vector-icons'
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'

export type MainTabsParamsList = {
  Activities: undefined
  Summary: undefined
  Participants: undefined
}

export const MainTabs = () => {
  const Tab = createBottomTabNavigator<MainTabsParamsList>()

  return (
    <Tab.Navigator
      initialRouteName="Activities"
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.gray[200],
        tabBarInactiveTintColor: colors.gray[400],
        tabBarStyle: {
          backgroundColor: colors['background-secondary'],
          borderTopColor: colors['background-primary'],
          borderTopWidth: 1,
          height: 80,
          paddingBottom: 16,
          paddingTop: 12,
          paddingHorizontal: 8,
        },
        tabBarLabelStyle: {
          fontSize: 14,
          marginTop: 4,
        },
      }}
    >
      <Tab.Screen
        name="Activities"
        component={Activities}
        options={{
          title: 'Atividades',
          tabBarIcon: ({ color, size, focused }) => (
            <MaterialIcons
              name="format-list-bulleted"
              color={focused ? colors['green-base'] : color}
              size={size}
            />
          ),
          tabBarActiveTintColor: colors.gray[200],
        }}
      />
      <Tab.Screen
        name="Summary"
        component={Summary}
        options={{
          title: 'Resumo',
          tabBarIcon: ({ color, size, focused }) => (
            <MaterialIcons
              name="pie-chart-outline"
              color={focused ? colors['green-base'] : color}
              size={size}
            />
          ),
        }}
      />
      <Tab.Screen
        name="Participants"
        component={Participants}
        options={{
          title: 'Participantes',
          tabBarIcon: ({ color, size, focused }) => (
            <MaterialIcons
              name="people-outline"
              color={focused ? colors['green-base'] : color}
              size={size}
            />
          ),
        }}
      />
    </Tab.Navigator>
  )
}
