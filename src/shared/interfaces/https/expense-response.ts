import { PaymentStatus } from '../expense-split'

export interface ICreateExpenseRequest {
  title: string
  amountInCents: number
  payerId?: string
  participantsIds: string[]
}

export interface IUpdateExpenseRequest {
  title?: string
  amountInCents?: number
  payerId?: string
  participantsIds?: string[]
}

export interface IExpenseParticipantDebt {
  userId: string
  userName: string
  amountOwedInCents: number
}

export interface ICreateExpenseResponse {
  id: string
  name: string
  amountInCents: number
  payerId: string | null
  payerName: string | null
  activityId: string
  participants: IExpenseParticipantDebt[]
  createdAt: string | null
}

export interface IExpenseListItem {
  id: string
  name: string
  amountInCents: number
  payer: { userId: string; name: string } | null
  participantsCount: number
  createdAt: string | null
}

export interface IExpenseListResponse {
  expenses: IExpenseListItem[]
}

export interface ISetExpensePayerResponse {
  id: string
  name: string
  payerId: string | null
  payerName: string | null
  updatedAt: string | null
}

export interface IMarkPaymentResponse {
  id: string
  expenseId: string
  debtorId: string
  debtorName: string
  amountPaidInCents: number
  paidAt: string | null
}

export interface IToggleParticipantPaymentResponse {
  expenseId: string
  participantId: string
  participantName: string
  participantEmail: string
  amountOwedInCents: number
  amountPaidInCents: number
  remainingDebtInCents: number
  paymentStatus: PaymentStatus
}
