import { useAuthContext } from '@/context/auth.context'
import {
  ActivityListItem,
  UserExpenseStatistics,
} from '@/shared/interfaces/expense-split'
import * as activityService from '@/shared/services/activity.service'
import {
  createContext,
  FC,
  PropsWithChildren,
  useContext,
  useState,
} from 'react'

type ActivityContextType = {
  activities: ActivityListItem[]
  statistics: UserExpenseStatistics | null
  loadActivities: () => Promise<void>
  loadStatistics: () => Promise<void>
}

const ActivityContext = createContext({} as ActivityContextType)

export const ActivityContextProvider: FC<PropsWithChildren> = ({
  children,
}) => {
  const { user } = useAuthContext()
  const [activities, setActivities] = useState<ActivityListItem[]>([])
  const [statistics, setStatistics] = useState<UserExpenseStatistics | null>(
    null,
  )

  const loadActivities = async () => {
    if (!user?.id) return
    const data = await activityService.listUserActivities(user.id)
    setActivities(data)
  }

  const loadStatistics = async () => {
    const data = await activityService.getUserStatistics()
    setStatistics(data)
  }

  return (
    <ActivityContext.Provider
      value={{ activities, statistics, loadActivities, loadStatistics }}
    >
      {children}
    </ActivityContext.Provider>
  )
}

export const useActivityContext = () => useContext(ActivityContext)
