import {
  AxiosRequestConfig,
} from "axios"

import { apiClient } from "./client"

export async function fetcher<T>(
  config: AxiosRequestConfig
): Promise<T> {
  try {
    const response =
      await apiClient(config)

    return response.data
  } catch (error: any) {
    throw {
      message:
        error?.response?.data ||
        error.message,
      status:
        error?.response?.status,
    }
  }
}