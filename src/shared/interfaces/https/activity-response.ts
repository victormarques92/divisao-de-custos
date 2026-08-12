import { ActivityListItem } from '../expense-split'

export interface ICreateActivityRequest {
  title: string
  activityDate: string
}

export interface IUpdateActivityRequest {
  title?: string
  activityDate?: string
}

export interface ICreateActivityResponse {
  id: string
  name: string
  activityDate: string
  createdAt: string | null
}

export interface IActivityListResponse {
  activities: ActivityListItem[]
}
