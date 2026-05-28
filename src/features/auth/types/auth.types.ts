export interface LoginRequest {
  phone: string
  otp: string
}

export interface LoginResponse {
  access_token: string
  token_type?: string
}