export type TokenPair = {
  accessToken: string
  refreshToken: string
  expiresIn: number
}

export type UserResponse = {
  id: string
  name: string
  email: string
  emailTwoFactorEnabled: boolean
  createdAt: string
}

export type SignInResult =
  | TokenPair
  | {
      twoFactorRequired: true
      challengeId: string
      expiresIn: number
    }

export type CreateUserInput = {
  name: string
  email: string
  password: string
}

export type SignInInput = {
  email: string
  password: string
}

export type RequestPasswordRecoveryInput = {
  email: string
}

export type ResetPasswordInput = {
  email: string
  pin: string
  password: string
}

export type PasswordRecoveryResult = {
  message: string
}

export type ApiErrorBody = {
  statusCode: number
  message: string | string[]
  error?: string
  errorCode?: string
}

export type LedgerOperation =
  | "deposited"
  | "deposit_reversed"
  | "transfer_sent"
  | "transfer_received"
  | "transfer_reversed"

export type TransactionStatus = "pending" | "success"

export type Transaction = {
  id: string
  status: TransactionStatus
  operation: LedgerOperation
  value: string
  walletBalanceBefore: string
  walletBalanceAfter: string
  walletId: string
  sourceWalletId: string | null
  originalTransactionId: string | null
  relatedTransactionId: string | null
  createdAt: string
}

export type PaginatedTransactions = {
  items: Transaction[]
  nextCursor: string | null
}

export type CreateTransactionOperation =
  | "deposit"
  | "transfer"
  | "reverse_deposit"
  | "reverse_transfer"

export type CreateTransactionInput = {
  operation: CreateTransactionOperation
  value?: string
  destinationAddressId?: string
  originalTransactionId?: string
}

export type WalletResponse = {
  id: string
  balance: string
  addressId: string
  userId: string
  createdAt: string
}
