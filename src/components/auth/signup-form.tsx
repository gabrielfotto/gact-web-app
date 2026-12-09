"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { toast } from "sonner"

import { AuthCard } from "@/components/auth/auth-card"
import { Button } from "@/components/ui/button"
import {
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { PasswordRules } from "@/components/auth/password-rules"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { PasswordInput } from "@/components/ui/password-input"
import { useSignUp } from "@/hooks/use-auth-mutations"
import { ApiError, getErrorMessage } from "@/lib/api/errors"
import { isPasswordValid } from "@/lib/auth/constants"

export function SignupForm() {
  const router = useRouter()
  const signUpMutation = useSignUp()
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState<string | null>(null)
  const [passwordError, setPasswordError] = useState<string | null>(null)

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)
    setPasswordError(null)

    if (!isPasswordValid(password)) {
      setPasswordError("Atenda a todos os requisitos da senha")
      return
    }

    try {
      await signUpMutation.mutateAsync({ name, email, password })
      setName("")
      setEmail("")
      setPassword("")
      setError(null)
      setPasswordError(null)
      toast.success("Conta aberta")
      router.replace("/login?registered=1")
    } catch (err) {
      setPassword("")
      const message = getErrorMessage(err, "Não foi possível abrir a conta")
      setError(
        err instanceof ApiError && err.messages.length > 1
          ? err.messages.join(" · ")
          : message,
      )
      toast.error(message)
    }
  }

  return (
    <AuthCard>
      <CardHeader>
        <CardTitle>Abrir conta</CardTitle>
        <CardDescription>
          Crie sua conta digital para depositar, transferir e acompanhar o
          extrato.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={onSubmit} className="flex flex-col gap-4">
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="name">Nome completo</FieldLabel>
              <Input
                id="name"
                name="name"
                type="text"
                autoComplete="name"
                required
                maxLength={120}
                value={name}
                onChange={(event) => setName(event.target.value)}
                disabled={signUpMutation.isPending}
              />
            </Field>

            <Field>
              <FieldLabel htmlFor="email">E-mail</FieldLabel>
              <Input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                disabled={signUpMutation.isPending}
              />
            </Field>

            <Field data-invalid={Boolean(passwordError) || undefined}>
              <FieldLabel htmlFor="password">Senha de acesso</FieldLabel>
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
                disabled={signUpMutation.isPending}
              />
              <PasswordRules password={password} />
              {passwordError ? <FieldError>{passwordError}</FieldError> : null}
            </Field>

            {error ? <FieldError>{error}</FieldError> : null}
          </FieldGroup>

          <Button
            type="submit"
            className="w-full"
            disabled={signUpMutation.isPending}
            size="lg"
          >
            {signUpMutation.isPending ? "Abrindo conta…" : "Abrir conta"}
          </Button>
        </form>
      </CardContent>
      <CardFooter className="justify-center text-sm text-muted-foreground">
        Já tem conta?{" "}
        <Link
          href="/login"
          className="ml-1 font-medium text-foreground underline-offset-4 hover:underline"
        >
          Acessar
        </Link>
      </CardFooter>
    </AuthCard>
  )
}
