"use client"

import { LanguagesIcon, MonitorIcon, MoonIcon, SunIcon } from "lucide-react"
import { useTheme } from "next-themes"
import { useEffect, useState } from "react"

import { useLocale } from "@/components/providers/locale-provider"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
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
    <div className={className}>
      <DropdownMenu>
        <DropdownMenuTrigger
          render={
            <Button
              variant="outline"
              size="icon"
              className="rounded-full"
              aria-label={`${t("prefs.theme")} / ${t("prefs.language")}`}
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
        <DropdownMenuContent align={align} className="w-48">
          <DropdownMenuGroup>
            <DropdownMenuLabel>{t("prefs.theme")}</DropdownMenuLabel>
            <DropdownMenuItem onClick={() => onTheme("light")}>
              <SunIcon />
              {t("prefs.light")}
              {mounted && theme === "light" ? " ·" : ""}
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onTheme("dark")}>
              <MoonIcon />
              {t("prefs.dark")}
              {mounted && theme === "dark" ? " ·" : ""}
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onTheme("system")}>
              <MonitorIcon />
              {t("prefs.system")}
              {mounted && theme === "system" ? " ·" : ""}
            </DropdownMenuItem>
          </DropdownMenuGroup>
          <DropdownMenuSeparator />
          <DropdownMenuGroup>
            <DropdownMenuLabel>{t("prefs.language")}</DropdownMenuLabel>
            <DropdownMenuItem onClick={() => onLocale("pt")}>
              <LanguagesIcon />
              {t("prefs.portuguese")}
              {locale === "pt" ? " ·" : ""}
            </DropdownMenuItem>
            <DropdownMenuItem onClick={() => onLocale("en")}>
              <LanguagesIcon />
              {t("prefs.english")}
              {locale === "en" ? " ·" : ""}
            </DropdownMenuItem>
          </DropdownMenuGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  )
}
