"use client"

import { useLocale } from "@/components/providers/locale-provider"
import { Button } from "@/components/ui/button"

type ErrorStateProps = {
  title?: string
  description: string
  onRetry?: () => void
  retryLabel?: string
}

export function ErrorState({
  title,
  description,
  onRetry,
  retryLabel,
}: ErrorStateProps) {
  const { t } = useLocale()

  return (
    <div className="rounded-xl border border-destructive/20 bg-destructive/5 px-6 py-10 text-center">
      <p className="font-medium text-destructive">
        {title ?? t("common.somethingWrong")}
      </p>
      <p className="mt-1 text-sm text-muted-foreground">{description}</p>
      {onRetry ? (
        <Button className="mt-4" variant="outline" onClick={onRetry}>
          {retryLabel ?? t("common.retry")}
        </Button>
      ) : null}
    </div>
  )
}
