"use client"

import { useInfiniteQuery } from "@tanstack/react-query"

import { listTransactions } from "@/lib/api/transactions"
import {
  queryKeys,
  type TransactionsListFilters,
} from "@/lib/query-keys"

const PAGE_SIZE = 20

export function useTransactions(filters: TransactionsListFilters = {}) {
  return useInfiniteQuery({
    queryKey: queryKeys.transactions.list(filters),
    queryFn: ({ pageParam }) =>
      listTransactions({
        limit: PAGE_SIZE,
        cursor: pageParam,
        from: filters.from,
        to: filters.to,
      }),
    initialPageParam: undefined as string | undefined,
    getNextPageParam: (lastPage) => lastPage.nextCursor ?? undefined,
  })
}
