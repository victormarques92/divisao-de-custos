export type PaymentStatus = 'pending' | 'paid' | 'partial'

export interface ParticipantInfo {
  id: string
  name: string
  email: string
}

export interface ActivityListItem {
  id: string
  name: string
  totalAmountInCents: number
  activityDate: string
  participantsAmount: number
  participants: ParticipantInfo[]
  expensesAmount: number
}

export interface ActivityExpenseInfo {
  id: string
  name: string
  amountInCents: number
  payerName: string | null
  payerId: string | null
  participants: {
    id: string
    name: string
    email: string
    paymentStatus: PaymentStatus
  }[]
  paymentStatus: PaymentStatus
}

export interface ActivityDetail {
  id: string
  name: string
  activityDate: string
  participants: ParticipantInfo[]
  expenses: ActivityExpenseInfo[]
  totalAmountInCents: number
}

export interface UserExpenseStatistics {
  amountPaidInCents: number
  paidExpensesCount: number
  amountToPayInCents: number
  expensesToPayCount: number
  totalExpensesAmountInCents: number
  activitiesCount: number
  expensesCount: number
  uniqueParticipantsCount: number
}

export interface UserListItem {
  id: string
  name: string
  email: string
  isInActivity?: boolean | null
}

export interface ExpenseDetail {
  id: string
  name: string
  amountInCents: number
  payer: { userId: string; name: string; email: string } | null
  activityId: string
  activityName: string
  participants: {
    userId: string
    name: string
    email: string
    amountOwedInCents: number
    amountPaidInCents: number
    remainingDebtInCents: number
    paymentStatus: PaymentStatus
  }[]
  payments: {
    id: string
    debtorId: string
    debtorName: string
    amountPaidInCents: number
    paidAt: string | null
  }[]
  createdAt: string | null
}

export interface GlobalBalance {
  globalNetBalanceInCents: number
  compensatedDebts: {
    creditorName: string
    creditorId: string
    netAmountInCents: number
    activitiesCount: number
    activities: {
      activityId: string
      activityName: string
      amountInCents: number
    }[]
  }[]
  compensatedCredits: {
    debtorName: string
    debtorId: string
    netAmountInCents: number
    activitiesCount: number
    activities: {
      activityId: string
      activityName: string
      amountInCents: number
    }[]
  }[]
}
