import axios from 'axios'
import { Platform } from 'react-native'
import { AppError } from '../helpers/AppError'
import { addTokenToRequest } from '../helpers/axios.helper'

const baseURL = Platform.select({
  ios: 'http://localhost:8080/api/v1',
  android: 'http://10.0.2.2:8080/api/v1',
  default: 'http://localhost:8080/api/v1',
})

export const expenseSplitApi = axios.create({
  baseURL,
})

addTokenToRequest(expenseSplitApi)

expenseSplitApi.interceptors.response.use(
  (config) => config,
  (error) => {
    if (error.response?.data) {
      const data = error.response.data
      const message =
        data.reason || data.message || data.error || 'Falha na requisição'
      return Promise.reject(new AppError(message))
    }

    return Promise.reject(new AppError('Falha na requisição'))
  },
)
