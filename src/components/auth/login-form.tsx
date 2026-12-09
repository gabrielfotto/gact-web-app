"use client"

import Link from "next/link"
import { useRouter, useSearchParams } from "next/navigation"
import { useLayoutEffect, useState } from "react"
import { toast } from "sonner"

import { AuthCard } from "@/components/auth/auth-card"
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
import { useSignIn, useResendEmailTwoFactor, useVerifyEmailTwoFactor } from "@/hooks/use-auth-mutations"
import { useResendCooldown } from "@/hooks/use-resend-cooldown"
import { ApiError, getErrorMessage } from "@/lib/api/errors"

export function LoginForm() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const { t } = useLocale()
  const signInMutation = useSignIn()
  const verifyMutation = useVerifyEmailTwoFactor()
  const resendMutation = useResendEmailTwoFactor()
  const registered = searchParams.get("registered") === "1"
  const resetDone = searchParams.get("reset") === "1"
  const fromLogout = searchParams.get("logout") === "1"
  const nextPath = searchParams.get("next") || "/"

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [pin, setPin] = useState("")
  const [challengeId, setChallengeId] = useState<string | null>(null)
  const [error, setError] = useState<string | null>(null)
  const { secondsLeft, isCoolingDown, start: startResendCooldown } =
    useResendCooldown(challengeId)

  useLayoutEffect(() => {
    if (!resetDone && !fromLogout) return
    setChallengeId(null)
    setPin("")
    setError(null)
    signInMutation.reset()
    verifyMutation.reset()
    toast.dismiss()
    if (fromLogout) {
      router.replace("/login", { scroll: false })
    }
  }, [resetDone, fromLogout]) // eslint-disable-line react-hooks/exhaustive-deps -- query flags de entrada

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)

    try {
      const result = await signInMutation.mutateAsync({ email, password })
      setEmail("")
      setPassword("")
      if ("twoFactorRequired" in result) {
        startResendCooldown(result.challengeId)
        setChallengeId(result.challengeId)
        setPin("")
        toast.success(t("auth.codeSent"))
        return
      }
      setError(null)
      toast.success(t("auth.accessGranted"))
      router.replace(nextPath)
      router.refresh()
    } catch (err) {
      setPassword("")
      const message = getErrorMessage(err, t("auth.loginFailed"))
      setError(message)
      if (!(err instanceof ApiError && err.statusCode === 401)) {
        toast.error(message)
      }
    }
  }

  async function onVerify(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    if (!challengeId) return
    if (!/^\d{6}$/.test(pin)) {
      setError(t("auth.invalidPin"))
      return
    }
    try {
      await verifyMutation.mutateAsync({ challengeId, pin })
      setChallengeId(null)
      setPin("")
      setError(null)
      toast.success(t("auth.accessGranted"))
      router.replace(nextPath)
      router.refresh()
    } catch (err) {
      setPin("")
      const message = getErrorMessage(err, t("auth.pinFailed"))
      setError(message)
      toast.error(message)
    }
  }

  async function onResend() {
    if (!challengeId || isCoolingDown) return
    try {
      const result = await resendMutation.mutateAsync(challengeId)
      startResendCooldown()
      toast.success(result.message)
    } catch (err) {
      toast.error(getErrorMessage(err, t("auth.resendFailed")))
    }
  }

  return (
    <AuthCard>
      <CardHeader>
        <CardTitle>
          {challengeId ? t("auth.verifyTitle") : t("auth.loginTitle")}
        </CardTitle>
        <CardDescription>
          {challengeId
            ? t("auth.verifyDescription")
            : t("auth.loginDescription")}
        </CardDescription>
      </CardHeader>
      <CardContent>
        {challengeId ? (
          <form onSubmit={onVerify} className="flex flex-col gap-4">
            <FieldGroup>
              <Field data-invalid={Boolean(error) || undefined}>
                <FieldLabel htmlFor="pin">{t("auth.pin")}</FieldLabel>
                <Input
                  id="pin"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={6}
                  placeholder="000000"
                  value={pin}
                  onChange={(event) =>
                    setPin(event.target.value.replace(/\D/g, "").slice(0, 6))
                  }
                  disabled={verifyMutation.isPending}
                  autoFocus
                />
                {error ? <FieldError>{error}</FieldError> : null}
              </Field>
            </FieldGroup>
            <Button
              type="submit"
              className="w-full"
              disabled={verifyMutation.isPending}
              size="lg"
            >
              {verifyMutation.isPending
                ? t("auth.validating")
                : t("auth.confirmPin")}
            </Button>
            <div className="flex items-center justify-between text-sm">
              <button
                type="button"
                className="font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                onClick={() => {
                  setChallengeId(null)
                  setPin("")
                  setError(null)
                }}
              >
                {t("auth.back")}
              </button>
              <button
                type="button"
                className="font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline disabled:pointer-events-none disabled:opacity-50"
                disabled={isCoolingDown || resendMutation.isPending}
                onClick={() => void onResend()}
              >
                {resendMutation.isPending
                  ? t("auth.resending")
                  : isCoolingDown
                    ? t("auth.resendIn", { seconds: secondsLeft })
                    : t("auth.resend")}
              </button>
            </div>
          </form>
        ) : (
        <form onSubmit={onSubmit} className="flex flex-col gap-4">
          {registered ? (
            <p className="rounded-lg bg-muted px-3 py-2 text-sm text-muted-foreground">
              {t("auth.registeredBanner")}
            </p>
          ) : null}
          {resetDone ? (
            <p className="rounded-lg bg-muted px-3 py-2 text-sm text-muted-foreground">
              {t("auth.resetBanner")}
            </p>
          ) : null}

          <FieldGroup>
            <Field data-invalid={Boolean(error) || undefined}>
              <FieldLabel htmlFor="email">{t("auth.email")}</FieldLabel>
              <Input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                disabled={signInMutation.isPending}
              />
            </Field>

            <Field data-invalid={Boolean(error) || undefined}>
              <div className="flex items-center justify-between gap-2">
                <FieldLabel htmlFor="password">{t("auth.password")}</FieldLabel>
                <Link
                  href="/password-recovery"
                  className="text-xs font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                >
                  {t("auth.forgotPassword")}
                </Link>
              </div>
              <PasswordInput
                id="password"
                name="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                disabled={signInMutation.isPending}
              />
              {error ? <FieldError>{error}</FieldError> : null}
            </Field>
          </FieldGroup>

          <Button
            type="submit"
            className="w-full"
            disabled={signInMutation.isPending}
            size="lg"
          >
            {signInMutation.isPending ? t("auth.validating") : t("auth.access")}
          </Button>
        </form>
        )}
      </CardContent>
      <CardFooter className="justify-center text-sm text-muted-foreground">
        {t("auth.noAccount")}{" "}
        <Link
          href="/signup"
          className="ml-1 font-medium text-foreground underline-offset-4 hover:underline"
        >
          {t("auth.openAccount")}
        </Link>
      </CardFooter>
    </AuthCard>
  )
}
