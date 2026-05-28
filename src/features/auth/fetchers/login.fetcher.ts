import { fetcher } from "@/shared/api/fetcher"
import {
  LoginRequest,
  LoginResponse,
} from "../types/auth.types"

export async function loginFetcher(
  payload: LoginRequest
) {
  return fetcher<LoginResponse>({
    url: "/auth/login",
    method: "POST",
    data: payload,
  })
}