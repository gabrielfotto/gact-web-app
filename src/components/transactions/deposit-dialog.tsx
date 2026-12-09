"use client"

import { useState } from "react"
import { toast } from "sonner"

import { useLocale } from "@/components/providers/locale-provider"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { CurrencyInput } from "@/components/ui/currency-input"
import { useCreateTransaction } from "@/hooks/use-create-transaction"
import { getErrorMessage } from "@/lib/api/errors"
import { normalizeMoneyInput } from "@/lib/money"

type DepositDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function DepositDialog({ open, onOpenChange }: DepositDialogProps) {
  const { t } = useLocale()
  const createTransaction = useCreateTransaction()
  const [value, setValue] = useState("")
  const [error, setError] = useState<string | null>(null)

  function reset() {
    setValue("")
    setError(null)
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setError(null)

    const normalized = normalizeMoneyInput(value)
    if (!normalized) {
      setError(t("transactions.invalidAmount"))
      return
    }

    try {
      await createTransaction.mutateAsync({
        operation: "deposit",
        value: normalized,
      })
      toast.success(t("transactions.depositSuccess"))
      reset()
      onOpenChange(false)
    } catch (err) {
      const message = getErrorMessage(err, t("transactions.depositFailed"))
      setError(message)
      toast.error(message)
    }
  }

  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        if (!next) {
          reset()
        }
        onOpenChange(next)
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t("transactions.depositTitle")}</DialogTitle>
          <DialogDescription>
            {t("transactions.depositDescription")}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={onSubmit} className="flex flex-col gap-4">
          <FieldGroup>
            <Field data-invalid={Boolean(error) || undefined}>
              <FieldLabel htmlFor="deposit-value">
                {t("transactions.depositValue")}
              </FieldLabel>
              <CurrencyInput
                id="deposit-value"
                value={value}
                onValueChange={setValue}
                disabled={createTransaction.isPending}
                autoFocus
              />
              {error ? <FieldError>{error}</FieldError> : null}
            </Field>
          </FieldGroup>

          <DialogFooter>
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={createTransaction.isPending}
            >
              {t("common.cancel")}
            </Button>
            <Button type="submit" disabled={createTransaction.isPending}>
              {createTransaction.isPending
                ? t("transactions.crediting")
                : t("transactions.confirmDeposit")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
