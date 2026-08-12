import AsyncStorage from '@react-native-async-storage/async-storage'
import { AxiosInstance, InternalAxiosRequestConfig } from 'axios'
import { IAuthenticateResponse } from '../interfaces/https/authenticate-response'

export const STORAGE_KEY = 'expense-split-user'

export const addTokenToRequest = (axiosInstance: AxiosInstance) => {
  axiosInstance.interceptors.request.use(
    async (config: InternalAxiosRequestConfig) => {
      const userData = await AsyncStorage.getItem(STORAGE_KEY)

      if (userData) {
        const { token } = JSON.parse(userData) as IAuthenticateResponse

        if (token) {
          config.headers.Authorization = `Bearer ${token}`
        }
      }

      config.headers['Accept-Language'] = 'pt-BR'

      return config
    },
  )
}
