"use client"

import { useQuery } from "@tanstack/react-query"

import { getMe } from "@/lib/api/auth"
import { queryKeys } from "@/lib/query-keys"

export function useMe() {
  return useQuery({
    queryKey: queryKeys.auth.me,
    queryFn: getMe,
  })
}
