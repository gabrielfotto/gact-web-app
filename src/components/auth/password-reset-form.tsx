"use client"

import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { useState } from "react"
import { toast } from "sonner"

import { AuthCard } from "@/components/auth/auth-card"
import { PasswordRules } from "@/components/auth/password-rules"
import { useLocale } from "@/components/providers/locale-provider"
import { Button } from "@/components/ui/button"
import {
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { PasswordInput } from "@/components/ui/password-input"
import { usePasswordReset } from "@/hooks/use-auth-mutations"
import { getErrorMessage } from "@/lib/api/errors"
import { isPasswordValid } from "@/lib/auth/constants"

export function PasswordResetForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { t } = useLocale()
  const resetMutation = usePasswordReset()
  const [email, setEmail] = useState(searchParams.get("email") ?? "")
  const [pin, setPin] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [passwordError, setPasswordError] = useState<string | null>(null)

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    setPasswordError(null)

    if (!/^\d{6}$/.test(pin)) {
      setError(t("auth.invalidPin"))
      return
    }

    if (!isPasswordValid(password)) {
      setPasswordError(t("auth.passwordRequirements"))
      return
    }

    try {
      await resetMutation.mutateAsync({
        email: email.trim().toLowerCase(),
        pin,
        password,
      })
      setEmail("")
      setPin("")
      setPassword("")
      setError(null)
      setPasswordError(null)
      toast.success(t("auth.passwordUpdated"))
      router.replace("/login?reset=1")
    } catch (err) {
      setPin("")
      setPassword("")
      const message = getErrorMessage(err, t("auth.resetFailed"))
      setError(message)
      toast.error(message)
    }
  }

  return (
    <AuthCard>
      <CardHeader>
        <CardTitle>{t("auth.resetTitle")}</CardTitle>
        <CardDescription>{t("auth.resetDescription")}</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={onSubmit} className="flex flex-col gap-4">
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="email">{t("auth.accountEmail")}</FieldLabel>
              <Input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                disabled={resetMutation.isPending}
              />
            </Field>

            <Field data-invalid={Boolean(error) || undefined}>
              <FieldLabel htmlFor="pin">{t("auth.verificationCode")}</FieldLabel>
              <Input
                id="pin"
                name="pin"
                inputMode="numeric"
                autoComplete="one-time-code"
                required
                maxLength={6}
                placeholder="000000"
                value={pin}
                onChange={(event) =>
                  setPin(event.target.value.replace(/\D/g, "").slice(0, 6))
                }
                disabled={resetMutation.isPending}
                autoFocus
              />
            </Field>

            <Field data-invalid={Boolean(passwordError) || undefined}>
              <FieldLabel htmlFor="password">{t("auth.newPassword")}</FieldLabel>
              <PasswordInput
                id="password"
                name="password"
                autoComplete="new-password"
                required
                minLength={12}
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value)
                  if (passwordError) {
                    setPasswordError(null)
                  }
                }}
                disabled={resetMutation.isPending}
              />
              <PasswordRules password={password} />
              {passwordError ? <FieldError>{passwordError}</FieldError> : null}
              {error ? <FieldError>{error}</FieldError> : null}
            </Field>
          </FieldGroup>

          <Button
            type="submit"
            className="w-full"
            disabled={resetMutation.isPending}
            size="lg"
          >
            {resetMutation.isPending
              ? t("auth.updating")
              : t("auth.updatePassword")}
          </Button>
        </form>
      </CardContent>
      <CardFooter className="flex flex-col gap-2 text-sm text-muted-foreground">
        <p>
          {t("auth.noCode")}{" "}
          <Link
            href="/password-recovery"
            className="font-medium text-foreground underline-offset-4 hover:underline"
          >
            {t("auth.requestAgain")}
          </Link>
        </p>
        <p>
          <Link
            href="/login"
            className="font-medium text-foreground underline-offset-4 hover:underline"
          >
            {t("auth.backToAccess")}
          </Link>
        </p>
      </CardFooter>
    </AuthCard>
  )
}
