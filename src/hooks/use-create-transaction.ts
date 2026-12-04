"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"

import { createTransaction } from "@/lib/api/transactions"
import { queryKeys } from "@/lib/query-keys"

export function useCreateTransaction() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: createTransaction,
    onSuccess: async () => {
      await Promise.all([
        queryClient.invalidateQueries({ queryKey: queryKeys.wallets.me }),
        queryClient.invalidateQueries({
          queryKey: queryKeys.transactions.listRoot,
        }),
      ])
    },
  })
}
