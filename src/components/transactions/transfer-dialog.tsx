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
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { CurrencyInput } from "@/components/ui/currency-input"
import { Input } from "@/components/ui/input"
import { useCreateTransaction } from "@/hooks/use-create-transaction"
import { getErrorMessage } from "@/lib/api/errors"
import { normalizeMoneyInput } from "@/lib/money"

type TransferDialogProps = {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function TransferDialog({ open, onOpenChange }: TransferDialogProps) {
  const { t } = useLocale()
  const createTransaction = useCreateTransaction()
  const [value, setValue] = useState("")
  const [destinationAddressId, setDestinationAddressId] = useState("")
  const [error, setError] = useState<string | null>(null)

  function reset() {
    setValue("")
    setDestinationAddressId("")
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

    const address = destinationAddressId.trim().toUpperCase()
    if (!address) {
      setError(t("transactions.missingDestination"))
      return
    }

    try {
      await createTransaction.mutateAsync({
        operation: "transfer",
        value: normalized,
        destinationAddressId: address,
      })
      toast.success(t("transactions.transferSuccess"))
      reset()
      onOpenChange(false)
    } catch (err) {
      const message = getErrorMessage(err, t("transactions.transferFailed"))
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
          <DialogTitle>{t("transactions.transferTitle")}</DialogTitle>
          <DialogDescription>
            {t("transactions.transferDescription")}
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={onSubmit} className="flex flex-col gap-4">
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="transfer-value">
                {t("transactions.transferValue")}
              </FieldLabel>
              <CurrencyInput
                id="transfer-value"
                value={value}
                onValueChange={setValue}
                disabled={createTransaction.isPending}
                autoFocus
              />
            </Field>

            <Field data-invalid={Boolean(error) || undefined}>
              <FieldLabel htmlFor="transfer-address">
                {t("transactions.destinationKey")}
              </FieldLabel>
              <Input
                id="transfer-address"
                placeholder="7K2M9XQH"
                value={destinationAddressId}
                onChange={(event) =>
                  setDestinationAddressId(event.target.value.toUpperCase())
                }
                disabled={createTransaction.isPending}
                maxLength={8}
                autoCapitalize="characters"
              />
              <FieldDescription>
                {t("transactions.destinationKeyHint")}
              </FieldDescription>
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
                ? t("transactions.sending")
                : t("transactions.confirmTransfer")}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
