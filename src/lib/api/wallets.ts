import { apiRequest } from "@/lib/api/client"
import type { WalletResponse } from "@/lib/api/types"

export async function getMyWallet(): Promise<WalletResponse> {
  return apiRequest<WalletResponse>("/wallets/me", { auth: true })
}
