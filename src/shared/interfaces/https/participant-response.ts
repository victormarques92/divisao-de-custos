export interface IAddParticipantsRequest {
  participantsIds: string[]
}

export interface IParticipantJoined {
  userId: string
  name: string
  email: string
  joinedAt: string | null
}

export interface IAddParticipantsResponse {
  acitivityId: string
  addedParticipants: IParticipantJoined[]
  message: string
}

export interface IRemoveParticipantResponse {
  activityId: string
  removedUserId: string
  removedUserName: string
  message: string
}

export interface IActivityParticipantsResponse {
  activityId: string
  activityName: string
  participants: IParticipantJoined[]
}
