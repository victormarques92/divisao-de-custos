import { expenseSplitApi } from '../api/expense-split'
import {
  ActivityDetail,
  ActivityListItem,
  UserExpenseStatistics,
} from '../interfaces/expense-split'

export const listUserActivities = async (userId: string) => {
  const { data } = await expenseSplitApi.get<{ activities: ActivityListItem[] }>(
    `/users/${userId}/activities`,
  )
  return data.activities
}

export const getActivityDetail = async (activityId: string) => {
  const { data } = await expenseSplitApi.get<ActivityDetail>(
    `/activities/${activityId}`,
  )
  return data
}

export const createActivity = async (payload: {
  title: string
  activityDate: string
}) => {
  const { data } = await expenseSplitApi.post('/activities', payload)
  return data
}

export const updateActivity = async (
  activityId: string,
  payload: { title?: string; activityDate?: string },
) => {
  const { data } = await expenseSplitApi.put(
    `/activities/${activityId}`,
    payload,
  )
  return data
}

export const deleteActivity = async (activityId: string) => {
  await expenseSplitApi.delete(`/activities/${activityId}`)
}

export const getUserStatistics = async () => {
  const { data } = await expenseSplitApi.get<UserExpenseStatistics>(
    '/users/me/statistics',
  )
  return data
}
