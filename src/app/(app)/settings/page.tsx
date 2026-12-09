"use client"

import Link from "next/link"
import { ArrowLeftIcon } from "lucide-react"

import { useLocale } from "@/components/providers/locale-provider"
import { TwoFactorSettings } from "@/components/settings/two-factor-settings"
import { Button } from "@/components/ui/button"

export default function SettingsPage() {
  const { t } = useLocale()

  return (
    <div className="mx-auto flex w-full max-w-lg flex-col gap-6">
      <div className="flex flex-col gap-4">
        <Button
          variant="ghost"
          size="sm"
          className="-ml-2 w-fit text-muted-foreground"
          nativeButton={false}
          render={<Link href="/" />}
        >
          <ArrowLeftIcon />
          {t("settings.back")}
        </Button>
        <div className="flex flex-col gap-1">
          <h1 className="font-heading text-2xl font-semibold tracking-tight">
            {t("settings.title")}
          </h1>
          <p className="text-sm text-muted-foreground">
            {t("settings.description")}
          </p>
        </div>
      </div>
      <TwoFactorSettings />
    </div>
  )
}
