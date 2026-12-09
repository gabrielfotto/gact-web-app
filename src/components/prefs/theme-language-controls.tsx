"use client"

import { CheckIcon, MonitorIcon, MoonIcon, SunIcon } from "lucide-react"
import { useTheme } from "next-themes"
import { useEffect, useState } from "react"

import { LocaleFlag } from "@/components/prefs/locale-flag"
import { useLocale } from "@/components/providers/locale-provider"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import type { AppLocale, ThemePreference } from "@/lib/shared-prefs"

type ThemeLanguageControlsProps = {
  className?: string
  align?: "start" | "end"
}

export function ThemeLanguageControls({
  className,
  align = "end",
}: ThemeLanguageControlsProps) {
  const { theme, setTheme } = useTheme()
  const { locale, setLocale, t } = useLocale()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  function onTheme(next: ThemePreference) {
    setTheme(next)
  }

  function onLocale(next: AppLocale) {
    setLocale(next)
  }

  return (
    <div className={`flex items-center gap-2 ${className ?? ""}`}>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              variant="outline"
              size="icon"
              className="rounded-full"
              aria-label={t("prefs.theme")}
            />
          }
        >
          {mounted && theme === "light" ? (
            <SunIcon />
          ) : mounted && theme === "system" ? (
            <MonitorIcon />
          ) : (
            <MoonIcon />
          )}
        </DropdownMenuTrigger>
        <DropdownMenuContent align={align} className="w-44">
          <DropdownMenuGroup>
            <DropdownMenuLabel>{t("prefs.theme")}</DropdownMenuLabel>
            <DropdownMenuItem onClick={() => onTheme("light")}>
              <SunIcon />
              <span className="flex-1">{t("prefs.light")}</span>
              {mounted && theme === "light" ? (
                <CheckIcon className="size-3.5 opacity-70" />
              ) : null}
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onTheme("dark")}>
              <MoonIcon />
              <span className="flex-1">{t("prefs.dark")}</span>
              {mounted && theme === "dark" ? (
                <CheckIcon className="size-3.5 opacity-70" />
              ) : null}
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onTheme("system")}>
              <MonitorIcon />
              <span className="flex-1">{t("prefs.system")}</span>
              {mounted && theme === "system" ? (
                <CheckIcon className="size-3.5 opacity-70" />
              ) : null}
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>

      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              variant="outline"
              size="icon"
              className="rounded-full"
              aria-label={t("prefs.language")}
            />
          }
        >
          <LocaleFlag locale={locale} />
        </DropdownMenuTrigger>
        <DropdownMenuContent align={align} className="w-44">
          <DropdownMenuGroup>
            <DropdownMenuLabel>{t("prefs.language")}</DropdownMenuLabel>
            <DropdownMenuItem onClick={() => onLocale("pt")}>
              <LocaleFlag locale="pt" />
              <span className="flex-1">{t("prefs.portuguese")}</span>
              {locale === "pt" ? (
                <CheckIcon className="size-3.5 opacity-70" />
              ) : null}
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onLocale("en")}>
              <LocaleFlag locale="en" />
              <span className="flex-1">{t("prefs.english")}</span>
              {locale === "en" ? (
                <CheckIcon className="size-3.5 opacity-70" />
              ) : null}
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}
