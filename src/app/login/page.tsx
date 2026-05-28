import LoginForm from "@/features/auth/components/LoginForm"

export default function LoginPage() {
  return (
    <main className="min-h-screen bg-slate-100 flex items-center justify-center p-6">
      <div className="w-full max-w-md">
        <div className="mb-6 text-center">
          <h1 className="text-3xl font-bold">
            QMS Login
          </h1>

          <p className="text-slate-500">
            Secure marketplace access
          </p>
        </div>

        <LoginForm />
      </div>
    </main>
  )
}