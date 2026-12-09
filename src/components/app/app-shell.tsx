"use client"

import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { toast } from "sonner"

import { AppHeader } from "@/components/app/app-header"
import { useLocale } from "@/components/providers/locale-provider"
import { useMe } from "@/hooks/use-me"
import { getErrorMessage } from "@/lib/api/errors"
import { clearSignedIn } from "@/lib/auth/session-flag"

export function AppShell({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const meQuery = useMe()
  const { t } = useLocale()

  useEffect(() => {
    if (!meQuery.isError) {
      return
    }

    clearSignedIn()
    toast.error(
      getErrorMessage(meQuery.error, t("app.sessionExpired")),
    )
    router.replace("/login?logout=1")
  }, [meQuery.isError, meQuery.error, router, t])

  return (
    <div className="flex min-h-full flex-1 flex-col">
      <AppHeader user={meQuery.data ?? null} loading={meQuery.isLoading} />
      <div className="mx-auto flex w-full max-w-5xl flex-1 flex-col px-4 py-6 sm:py-8">
        {children}
      </div>
    </div>
  )
}
