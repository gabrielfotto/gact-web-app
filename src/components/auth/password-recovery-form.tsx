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
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { usePasswordRecovery } from "@/hooks/use-auth-mutations"
import { getErrorMessage } from "@/lib/api/errors"

export function PasswordRecoveryForm() {
  const router = useRouter()
  const recoveryMutation = usePasswordRecovery()
  const [email, setEmail] = useState("")
  const [error, setError] = useState<string | null>(null)

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)

    try {
      const normalizedEmail = email.trim().toLowerCase()
      const result = await recoveryMutation.mutateAsync({ email })
      setEmail("")
      setError(null)
      toast.success(result.message)
      router.push(
        `/password-reset?email=${encodeURIComponent(normalizedEmail)}`,
      )
    } catch (err) {
      const message = getErrorMessage(
        err,
        "Não foi possível iniciar a recuperação de acesso",
      )
      setError(message)
      toast.error(message)
    }
  }

  return (
    <AuthCard>
      <CardHeader>
        <CardTitle>Recuperar acesso</CardTitle>
        <CardDescription>
          Enviaremos um código de verificação ao e-mail cadastrado, se a conta
          existir.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={onSubmit} className="flex flex-col gap-4">
          <FieldGroup>
            <Field data-invalid={Boolean(error) || undefined}>
              <FieldLabel htmlFor="email">E-mail da conta</FieldLabel>
              <Input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                disabled={recoveryMutation.isPending}
                autoFocus
              />
              {error ? <FieldError>{error}</FieldError> : null}
            </Field>
          </FieldGroup>

          <Button
            type="submit"
            className="w-full"
            disabled={recoveryMutation.isPending}
            size="lg"
          >
            {recoveryMutation.isPending ? "Enviando…" : "Enviar código"}
          </Button>
        </form>
      </CardContent>
      <CardFooter className="justify-center text-sm text-muted-foreground">
        Lembrou a senha?{" "}
        <Link
          href="/login"
          className="ml-1 font-medium text-foreground underline-offset-4 hover:underline"
        >
          Acessar conta
        </Link>
      </CardFooter>
    </AuthCard>
  )
}
