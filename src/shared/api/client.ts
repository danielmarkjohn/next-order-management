import axios from "axios"
import { API_CONFIG } from "@/config/api.config"

export const apiClient =
  axios.create({
    baseURL:
      API_CONFIG.BASE_URL,
    timeout:
      API_CONFIG.TIMEOUT,
    withCredentials: true,
    headers: {
      "Content-Type":
        "application/json",
    },
  })