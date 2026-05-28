import "server-only"

import axios from "axios"
import { cookies } from "next/headers"
import { API_CONFIG } from "@/config/api.config"

export async function createServerClient() {
  const cookieStore =
    await cookies()

  const token =
    cookieStore.get(
      "access_token"
    )?.value

  console.log(
    "SERVER COOKIE TOKEN:",
    token
  )

  const headers: Record<
    string,
    string
  > = {
    "Content-Type":
      "application/json",
  }

  if (token) {
    headers.Authorization =
      `Bearer ${token}`
  }

  console.log(
    "AUTH HEADER:",
    headers.Authorization
  )

  return axios.create({
    baseURL:
      API_CONFIG.BASE_URL,
    withCredentials: true,
    headers,
  })
}