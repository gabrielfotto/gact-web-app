"use client"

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
import { useCreateTransaction } from "@/hooks/use-create-transaction"
import { getErrorMessage } from "@/lib/api/errors"
import type { Transaction } from "@/lib/api/types"
import { formatBrl } from "@/lib/money"
import { OPERATION_MESSAGE_KEYS } from "@/lib/transactions/labels"

type ReverseDialogProps = {
  transaction: Transaction | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function ReverseDialog({
  transaction,
  open,
  onOpenChange,
}: ReverseDialogProps) {
  const { t } = useLocale()
  const createTransaction = useCreateTransaction()

  async function onConfirm() {
    if (!transaction) {
      return
    }

    const operation =
      transaction.operation === "deposited"
        ? "reverse_deposit"
        : "reverse_transfer"

    try {
      await createTransaction.mutateAsync({
        operation,
        originalTransactionId: transaction.id,
      })
      toast.success(t("transactions.reverseSuccess"))
      onOpenChange(false)
    } catch (err) {
      toast.error(getErrorMessage(err, t("transactions.reverseFailed")))
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t("transactions.reverseTitle")}</DialogTitle>
          <DialogDescription>
            {t("transactions.reverseDescription")}
          </DialogDescription>
        </DialogHeader>

        {transaction ? (
          <div className="space-y-2 rounded-lg bg-muted/50 px-3 py-3 text-sm">
            <p>
              <span className="text-muted-foreground">
                {t("transactions.movementLabel")}:
              </span>{" "}
              {t(OPERATION_MESSAGE_KEYS[transaction.operation])}
            </p>
            <p>
              <span className="text-muted-foreground">
                {t("transactions.valueLabel")}:
              </span>{" "}
              {formatBrl(transaction.value)}
            </p>
          </div>
        ) : null}

        <DialogFooter>
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
            disabled={createTransaction.isPending}
          >
            {t("common.cancel")}
          </Button>
          <Button
            type="button"
            variant="destructive"
            onClick={() => void onConfirm()}
            disabled={createTransaction.isPending || !transaction}
          >
            {createTransaction.isPending
              ? t("transactions.reversing")
              : t("transactions.confirmReverse")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
