import { apiRequest } from "@/lib/api/client"
import type {
  CreateTransactionInput,
  PaginatedTransactions,
  Transaction,
} from "@/lib/api/types"

export async function listTransactions(params?: {
  limit?: number
  cursor?: string
  from?: string
  to?: string
}): Promise<PaginatedTransactions> {
  const search = new URLSearchParams()
  if (params?.limit !== undefined) {
    search.set("limit", String(params.limit))
  }
  if (params?.cursor) {
    search.set("cursor", params.cursor)
  }
  if (params?.from) {
    search.set("from", params.from)
  }
  if (params?.to) {
    search.set("to", params.to)
  }

  const query = search.toString()
  return apiRequest<PaginatedTransactions>(
    `/transactions${query ? `?${query}` : ""}`,
    { auth: true },
  )
}

export async function createTransaction(
  input: CreateTransactionInput,
): Promise<Transaction> {
  return apiRequest<Transaction>("/transactions", {
    method: "POST",
    body: input,
    auth: true,
  })
}
