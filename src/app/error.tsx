"use client"

import { useObserveError } from "@nestjs/observe-browser/next"
import Link from "next/link"

import { useLocale } from "@/components/providers/locale-provider"

export default function Error({
  error,
}: {
  error: Error & { digest?: string }
}) {
  useObserveError(error)
  const { t } = useLocale()

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-3 px-4 py-16 text-center">
      <h1 className="font-heading text-xl font-semibold">
        {t("common.somethingWrong")}
      </h1>
      <p className="max-w-sm text-sm text-muted-foreground">
        {t("common.pageLoadFailed")}
      </p>
      <Link
        href="/"
        className="text-sm font-medium underline-offset-4 hover:underline"
      >
        {t("common.backHome")}
      </Link>
    </div>
  )
}
