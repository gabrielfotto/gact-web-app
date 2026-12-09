"use client"

import { useState } from "react"
import { toast } from "sonner"
import { CopyIcon, CheckIcon } from "lucide-react"

import { useLocale } from "@/components/providers/locale-provider"
import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Skeleton } from "@/components/ui/skeleton"
import { cn } from "cn"
import { formatBrl, toCents } from "@/lib/money"

type WalletCardProps = {
  balance: string | null
  addressId: string | null
  loading?: boolean
}

export function WalletCard({
  balance,
  addressId,
  loading = false,
}: WalletCardProps) {
  const { t } = useLocale()
  const [copied, setCopied] = useState(false)

  async function onCopy() {
    if (!addressId) {
      return
    }

    try {
      await navigator.clipboard.writeText(addressId)
      setCopied(true)
      toast.success(t("transactions.keyCopied"))
      window.setTimeout(() => setCopied(false), 1500)
    } catch {
      toast.error(t("transactions.copyFailed"))
    }
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2">
      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            {t("transactions.availableBalance")}
          </CardTitle>
        </CardHeader>
        <CardContent>
          {loading ? (
            <Skeleton className="h-9 w-40" />
          ) : (
            <p
              className={cn(
                "font-heading text-3xl font-semibold tracking-tight",
                toCents(balance ?? "0.00") < BigInt(0) && "text-destructive",
              )}
            >
              {formatBrl(balance ?? "0.00")}
            </p>
          )}
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardTitle className="text-sm font-medium text-muted-foreground">
            {t("transactions.receiveKey")}
          </CardTitle>
          <CardDescription>
            {t("transactions.receiveKeyDescription")}
          </CardDescription>
        </CardHeader>
        <CardContent>
          {loading ? (
            <Skeleton className="h-9 w-full" />
          ) : addressId ? (
            <div className="flex items-center gap-2">
              <code className="min-w-0 flex-1 truncate rounded-lg bg-muted px-3 py-2 font-mono text-sm tracking-wider sm:text-base">
                {addressId}
              </code>
              <Button
                type="button"
                variant="outline"
                size="icon"
                onClick={() => void onCopy()}
                aria-label={t("transactions.copyKey")}
              >
                {copied ? <CheckIcon /> : <CopyIcon />}
              </Button>
            </div>
          ) : (
            <p className="text-sm text-muted-foreground">
              {t("transactions.keyUnavailable")}
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
