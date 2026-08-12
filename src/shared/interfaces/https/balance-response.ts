export interface IActivityBalanceTransfer {
  from: { userId: string; name: string }
  to: { userId: string; name: string }
  amountInCents: number
}

export interface IActivityBalanceResponse {
  activityId: string
  activityName: string
  transfers: IActivityBalanceTransfer[]
}

export interface IDetailedBalanceDebt {
  creditorName: string
  creditorId: string
  amountInCents: number
  activityName: string
  activityId: string
  expenseName: string
  expenseId: string
}

export interface IDetailedBalanceCredit {
  debtorName: string
  debtorId: string
  amountInCents: number
  activityName: string
  activityId: string
  expenseName: string
  expenseId: string
}

export interface IDetailedBalanceResponse {
  totalOwedToUserInCents: number
  totalUserOwesInCents: number
  debts: IDetailedBalanceDebt[]
  credits: IDetailedBalanceCredit[]
}

export interface IBalanceBetweenUsersResponse {
  netBalance: {
    debtor: { userId: string; name: string }
    creditor: { userId: string; name: string }
    amountInCents: number
  } | null
  details: {
    activityId: string
    activityName: string
    fromUser: string
    toUser: string
    amountInCents: number
  }[]
}
