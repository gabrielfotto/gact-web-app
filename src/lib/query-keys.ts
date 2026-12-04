export type TransactionsListFilters = {
  from?: string
  to?: string
}

export const queryKeys = {
  auth: {
    me: ["auth", "me"] as const,
  },
  wallets: {
    me: ["wallets", "me"] as const,
  },
  transactions: {
    listRoot: ["transactions", "list"] as const,
    list: (filters: TransactionsListFilters = {}) =>
      ["transactions", "list", filters] as const,
  },
}
