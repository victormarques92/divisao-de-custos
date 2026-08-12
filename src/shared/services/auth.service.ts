import { FormLoginParams } from '@/screens/Login/LoginForm'
import { FormRegisterParams } from '@/screens/Register/RegisterForm'
import { expenseSplitApi } from '../api/expense-split'
import { IAuthenticateResponse } from '../interfaces/https/authenticate-response'

export const authenticate = async (
  userData: FormLoginParams,
): Promise<IAuthenticateResponse> => {
  const { data } = await expenseSplitApi.post('/users/sign-in', userData)

  return {
    token: data.token,
    user: {
      id: data.id,
      name: data.name,
      email: data.email,
    },
  }
}

export const registerUser = async (
  formData: FormRegisterParams,
): Promise<IAuthenticateResponse> => {
  const { confirmPassword: _, ...payload } = formData
  const { data } = await expenseSplitApi.post('/users/sign-up', payload)

  return {
    token: data.token,
    user: {
      id: data.id,
      name: data.name,
      email: data.email,
    },
  }
}

export const getProfile = async () => {
  const { data } = await expenseSplitApi.get('/users/me')
  return data
}
