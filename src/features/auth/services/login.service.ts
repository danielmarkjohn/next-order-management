export async function loginService(
  phone: string,
  otp: string
) {
  const response =
    await fetch(
      "/api/auth/login",
      {
        method: "POST",
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify({
          phone,
          otp,
        }),
      }
    )

  if (!response.ok)
    throw new Error(
      "Login failed"
    )

  return response.json()
}