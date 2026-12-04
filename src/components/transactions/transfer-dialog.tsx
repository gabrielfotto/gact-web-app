"use client"

import { useState } from "react"
import { toast } from "sonner"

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
      setError("Informe um valor positivo com até 2 casas decimais")
      return
    }

    const address = destinationAddressId.trim().toUpperCase()
    if (!address) {
      setError("Informe a chave de recebimento da conta destino")
      return
    }

    try {
      await createTransaction.mutateAsync({
        operation: "transfer",
        value: normalized,
        destinationAddressId: address,
      })
      toast.success("Transferência enviada")
      reset()
      onOpenChange(false)
    } catch (err) {
      const message = getErrorMessage(
        err,
        "Não foi possível concluir a transferência",
      )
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
          <DialogTitle>Transferir</DialogTitle>
          <DialogDescription>
            Envie saldo para outra conta usando a chave de recebimento.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={onSubmit} className="flex flex-col gap-4">
          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="transfer-value">
                Valor da transferência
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
                Chave da conta destino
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
                Código de 8 caracteres da conta que receberá o valor.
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
              Cancelar
            </Button>
            <Button type="submit" disabled={createTransaction.isPending}>
              {createTransaction.isPending
                ? "Enviando…"
                : "Confirmar transferência"}
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  )
}
