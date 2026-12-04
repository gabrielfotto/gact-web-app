"use client"

import { useQuery } from "@tanstack/react-query"

import { getMyWallet } from "@/lib/api/wallets"
import { queryKeys } from "@/lib/query-keys"

export function useMyWallet() {
  return useQuery({
    queryKey: queryKeys.wallets.me,
    queryFn: getMyWallet,
  })
}
