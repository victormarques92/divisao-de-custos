import { ActivityDetail } from '@/screens/ActivityDetail'
import { ActivityForm } from '@/screens/ActivityForm'
import { ExpenseForm } from '@/screens/ExpenseForm'
import { createStackNavigator } from '@react-navigation/stack'
import { MainTabs } from './MainTabs'

export type PrivateStackParamsList = {
  MainTabs: undefined
  ActivityDetail: { activityId: string }
  ActivityForm: { activityId?: string }
  ExpenseForm: { activityId: string; expenseId?: string }
}

export const PrivateRoutes = () => {
  const PrivateStack = createStackNavigator<PrivateStackParamsList>()

  return (
    <PrivateStack.Navigator screenOptions={{ headerShown: false }}>
      <PrivateStack.Screen name="MainTabs" component={MainTabs} />
      <PrivateStack.Screen name="ActivityDetail" component={ActivityDetail} />
      <PrivateStack.Screen name="ActivityForm" component={ActivityForm} />
      <PrivateStack.Screen name="ExpenseForm" component={ExpenseForm} />
    </PrivateStack.Navigator>
  )
}
