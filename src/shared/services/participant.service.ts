import { expenseSplitApi } from '../api/expense-split'
import { UserListItem } from '../interfaces/expense-split'

export const listUsers = async (activityId?: string) => {
  const { data } = await expenseSplitApi.get<{ users: UserListItem[] }>(
    '/users',
    { params: activityId ? { activityId } : undefined },
  )
  return data.users
}

export const addParticipants = async (
  activityId: string,
  participantsIds: string[],
) => {
  const { data } = await expenseSplitApi.post(
    `/activities/${activityId}/participants`,
    { participantsIds },
  )
  return data
}

export const removeParticipant = async (activityId: string, userId: string) => {
  const { data } = await expenseSplitApi.delete(
    `/activities/${activityId}/participants/${userId}`,
  )
  return data
}
