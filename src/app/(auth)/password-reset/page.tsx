import { Suspense } from "react"

import { PasswordResetForm } from "@/components/auth/password-reset-form"

export default function PasswordResetPage() {
  return (
    <Suspense
      fallback={<div className="text-center text-sm text-muted-foreground">Carregando…</div>}
    >
      <PasswordResetForm />
    </Suspense>
  )
}
