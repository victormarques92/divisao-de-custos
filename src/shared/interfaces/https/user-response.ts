import { UserListItem } from '../expense-split'

export interface IUserProfileResponse {
  id: string
  name: string
  email: string
  createdAt: string | null
}

export interface IUserListResponse {
  users: UserListItem[]
}
