"use client"

import { useLocale } from "@/components/providers/locale-provider"
import { ThemeLanguageControls } from "@/components/prefs/theme-language-controls"

export function AuthShell({ children }: { children: React.ReactNode }) {
  const { t } = useLocale()

  return (
    <div className="relative flex min-h-full flex-1 flex-col bg-[radial-gradient(ellipse_at_top,_oklch(0.92_0_0)_0%,_var(--background)_58%)] dark:bg-[radial-gradient(ellipse_at_top,_oklch(0.22_0_0)_0%,_var(--background)_58%)]">
      <div className="absolute right-4 top-4 z-10 sm:right-6 sm:top-6">
        <ThemeLanguageControls />
      </div>
      <div className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-4 py-10">
        <div className="mb-8 text-center">
          <p className="font-heading text-2xl font-semibold tracking-tight">
            {t("brand.name")}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            {t("brand.product")}
          </p>
        </div>
        {children}
      </div>
    </div>
  )
}
