import {
  AxiosError,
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
  } catch (error) {
    const err = error as AxiosError

    throw {
      message:
        err.response?.data ||
        err.message ||
        "API Error",
      status: err.response?.status,
    }
  }
}