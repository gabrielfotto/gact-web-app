"use client"

import { useState } from "react"
import { toast } from "sonner"

import { useLocale } from "@/components/providers/locale-provider"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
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
import { useMe } from "@/hooks/use-me"
import {
  useConfirmDisableEmailTwoFactor,
  useConfirmEnableEmailTwoFactor,
  useRequestDisableEmailTwoFactor,
  useRequestEnableEmailTwoFactor,
} from "@/hooks/use-auth-mutations"
import { getErrorMessage } from "@/lib/api/errors"

export function TwoFactorSettings() {
  const { t } = useLocale()
  const me = useMe()
  const requestEnable = useRequestEnableEmailTwoFactor()
  const confirmEnable = useConfirmEnableEmailTwoFactor()
  const requestDisable = useRequestDisableEmailTwoFactor()
  const confirmDisable = useConfirmDisableEmailTwoFactor()
  const [password, setPassword] = useState("")
  const [pin, setPin] = useState("")
  const [step, setStep] = useState<"idle" | "pin">("idle")
  const [error, setError] = useState<string | null>(null)

  const enabled = Boolean(me.data?.emailTwoFactorEnabled)
  const pending =
    requestEnable.isPending ||
    confirmEnable.isPending ||
    requestDisable.isPending ||
    confirmDisable.isPending

  function reset() {
    setPassword("")
    setPin("")
    setStep("idle")
    setError(null)
  }

  async function onRequest(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    try {
      const result = enabled
        ? await requestDisable.mutateAsync(password)
        : await requestEnable.mutateAsync(password)
      setPassword("")
      setError(null)
      toast.success(result.message)
      setStep("pin")
    } catch (err) {
      setPassword("")
      setError(getErrorMessage(err, t("settings.requestFailed")))
    }
  }

  async function onConfirm(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    if (!/^\d{6}$/.test(pin)) {
      setError(t("settings.invalidPin"))
      return
    }
    try {
      if (enabled) {
        await confirmDisable.mutateAsync(pin)
        toast.success(t("settings.disabledToast"))
      } else {
        await confirmEnable.mutateAsync(pin)
        toast.success(t("settings.enabledToast"))
      }
      reset()
    } catch (err) {
      setPin("")
      setError(getErrorMessage(err, t("settings.confirmFailed")))
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>{t("settings.twoFactorTitle")}</CardTitle>
        <CardAction>
          <Badge variant={enabled ? "secondary" : "outline"}>
            {enabled ? t("settings.active") : t("settings.inactive")}
          </Badge>
        </CardAction>
        <CardDescription>
          {enabled
            ? t("settings.enabledDescription")
            : t("settings.disabledDescription")}
        </CardDescription>
      </CardHeader>
      <CardContent>
        {step === "idle" ? (
          <form onSubmit={onRequest} className="flex flex-col gap-4">
            <FieldGroup>
              <Field data-invalid={Boolean(error) || undefined}>
                <FieldLabel htmlFor="two-factor-password">
                  {t("settings.currentPassword")}
                </FieldLabel>
                <PasswordInput
                  id="two-factor-password"
                  autoComplete="current-password"
                  required
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  disabled={pending}
                />
                {error ? <FieldError>{error}</FieldError> : null}
              </Field>
            </FieldGroup>
            <Button type="submit" disabled={pending || me.isLoading}>
              {pending
                ? t("settings.sending")
                : enabled
                  ? t("settings.disable")
                  : t("settings.enable")}
            </Button>
          </form>
        ) : (
          <form onSubmit={onConfirm} className="flex flex-col gap-4">
            <FieldGroup>
              <Field data-invalid={Boolean(error) || undefined}>
                <FieldLabel htmlFor="two-factor-pin">
                  {t("settings.verificationCode")}
                </FieldLabel>
                <Input
                  id="two-factor-pin"
                  inputMode="numeric"
                  autoComplete="one-time-code"
                  maxLength={6}
                  placeholder="000000"
                  value={pin}
                  onChange={(event) =>
                    setPin(event.target.value.replace(/\D/g, "").slice(0, 6))
                  }
                  disabled={pending}
                  autoFocus
                />
                {error ? <FieldError>{error}</FieldError> : null}
              </Field>
            </FieldGroup>
            <div className="flex gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={reset}
                disabled={pending}
              >
                {t("settings.cancel")}
              </Button>
              <Button type="submit" disabled={pending}>
                {pending ? t("settings.confirming") : t("settings.confirmCode")}
              </Button>
            </div>
          </form>
        )}
      </CardContent>
    </Card>
  )
}
