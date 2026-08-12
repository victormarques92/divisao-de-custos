import { expenseSplitApi } from '../api/expense-split'
import { ExpenseDetail } from '../interfaces/expense-split'

export const createExpense = async (
  activityId: string,
  payload: {
    title: string
    amountInCents: number
    payerId?: string | null
    participantsIds: string[]
  },
) => {
  const { data } = await expenseSplitApi.post(
    `/activities/${activityId}/expenses`,
    payload,
  )
  return data
}

export const updateExpense = async (
  expenseId: string,
  payload: {
    title?: string
    amountInCents?: number
    payerId?: string | null
    participantsIds?: string[]
  },
) => {
  const { data } = await expenseSplitApi.put(`/expenses/${expenseId}`, payload)
  return data
}

export const getExpenseDetail = async (expenseId: string) => {
  const { data } = await expenseSplitApi.get<ExpenseDetail>(
    `/expenses/${expenseId}`,
  )
  return data
}

export const deleteExpense = async (expenseId: string) => {
  await expenseSplitApi.delete(`/expenses/${expenseId}`)
}

export const toggleParticipantPayment = async (
  expenseId: string,
  participantId: string,
) => {
  const { data } = await expenseSplitApi.put(
    `/expenses/${expenseId}/participants/${participantId}/payment/toggle`,
  )
  return data
}
