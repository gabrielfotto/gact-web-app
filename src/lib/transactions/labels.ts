import type { LedgerOperation, Transaction } from "@/lib/api/types"

export const OPERATION_LABELS: Record<LedgerOperation, string> = {
  deposited: "Depósito",
  deposit_reversed: "Estorno de depósito",
  transfer_sent: "Transferência enviada",
  transfer_received: "Transferência recebida",
  transfer_reversed: "Estorno de transferência",
}

export const STATUS_LABELS = {
  pending: "Em processamento",
  success: "Liquidada",
} as const

export function canRequestReverse(transaction: Transaction): boolean {
  return (
    transaction.status === "success" &&
    (transaction.operation === "deposited" ||
      transaction.operation === "transfer_sent")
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
