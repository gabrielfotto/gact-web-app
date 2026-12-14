import type { MessageKey } from "@/i18n"
import type { LedgerOperation, Transaction } from "@/lib/api/types"

export const OPERATION_MESSAGE_KEYS: Record<LedgerOperation, MessageKey> = {
  deposited: "operations.deposited",
  deposit_reversed: "operations.deposit_reversed",
  transfer_sent: "operations.transfer_sent",
  transfer_received: "operations.transfer_received",
  transfer_reversed: "operations.transfer_reversed",
  transfer_returned: "operations.transfer_returned",
}

export const STATUS_MESSAGE_KEYS = {
  pending: "status.pending",
  success: "status.success",
} as const satisfies Record<string, MessageKey>

export function canRequestReverse(transaction: Transaction): boolean {
  return (
    transaction.status === "success" && transaction.operation === "deposited"
  )
}

export function canRequestReturn(transaction: Transaction): boolean {
  return (
    transaction.status === "success" &&
    transaction.operation === "transfer_received"
  )
}

/** Só considera páginas já carregadas no client. */
export function isAlreadyReversed(
  transaction: Transaction,
  allLoaded: Transaction[],
): boolean {
  return allLoaded.some(
    (item) => item.originalTransactionId === transaction.id,
  )
}
