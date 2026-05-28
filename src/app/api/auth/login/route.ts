import { cookies } from "next/headers"
import { NextResponse } from "next/server"

export async function POST(
    req: Request
) {
    console.log(
        "NEXT LOGIN ROUTE HIT"
    )
    const body = await req.json()

    const response =
        await fetch(
            `${process.env.NEXT_PUBLIC_API_URL}/auth/login`,
            {
                method: "POST",
                headers: {
                    "Content-Type":
                        "application/json",
                },
                body: JSON.stringify(body),
            }
        )

    const data =
        await response.json()

    if (
        !response.ok ||
        !data.access_token
    ) {
        return NextResponse.json(
            {
                message:
                    "Login failed",
            },
            {
                status: 401,
            }
        )
    }

    const cookieStore =
        await cookies()

    cookieStore.set(
        "access_token",
        data.access_token,
        {
            httpOnly: true,
            secure: false,
            sameSite: "lax",
            path: "/",
            maxAge: 60 * 60 * 24,
        }
    )

    return NextResponse.json({
        success: true,
    })
}