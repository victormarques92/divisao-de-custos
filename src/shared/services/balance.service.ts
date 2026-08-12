import { expenseSplitApi } from '../api/expense-split'
import { GlobalBalance } from '../interfaces/expense-split'

export const getUserGlobalBalance = async (userId: string) => {
  const { data } = await expenseSplitApi.get<GlobalBalance>(
    `/balance/users/${userId}/global`,
  )
  return data
}
