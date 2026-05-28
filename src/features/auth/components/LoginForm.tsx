"use client"

import { useState } from "react"
import { loginService } from "../services/login.service"
import { useRouter } from "next/navigation"

export default function LoginForm() {
    const router = useRouter()
    const [phone, setPhone] =
        useState("+919845985821")

    const [otp, setOtp] =
        useState("1234")

    async function handleLogin() {
        try {
            await loginService(
                phone,
                otp
            )

            router.push("/")
            router.refresh()
        } catch {
            alert(
                "Login Failed"
            )
        }
    }

    return (
        <div className="space-y-3 rounded-3xl bg-white p-6 shadow-sm">
            <input
                value={phone}
                onChange={(e) =>
                    setPhone(
                        e.target.value
                    )
                }
                className="w-full rounded-xl border p-3"
                placeholder="Phone"
            />

            <input
                value={otp}
                onChange={(e) =>
                    setOtp(
                        e.target.value
                    )
                }
                className="w-full rounded-xl border p-3"
                placeholder="OTP"
            />

            <button
                onClick={
                    handleLogin
                }
                className="w-full rounded-xl bg-orange-500 py-3 text-white"
            >
                Login
            </button>
        </div>
    )
}