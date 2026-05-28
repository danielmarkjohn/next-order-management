import "server-only"

import {
  AxiosRequestConfig,
} from "axios"

import { createServerClient } from "./server-client"

export async function serverFetcher<T>(
  config: AxiosRequestConfig
): Promise<T> {
  const client =
    await createServerClient()

  const response =
    await client(config)

  return response.data
}