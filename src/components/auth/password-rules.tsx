"use client"

import { CheckIcon, CircleIcon } from "lucide-react"
import { cn } from "cn"

import { evaluatePasswordRules } from "@/lib/auth/constants"

type PasswordRulesProps = {
  password: string
  className?: string
}

export function PasswordRules({ password, className }: PasswordRulesProps) {
  const rules = evaluatePasswordRules(password)

  return (
    <ul className={cn("grid gap-1.5 pt-1", className)} aria-live="polite">
      {rules.map((rule) => (
        <li
          key={rule.id}
          className={cn(
            "flex items-center gap-2 text-xs transition-colors",
            rule.met ? "text-emerald-500" : "text-muted-foreground",
          )}
        >
          {rule.met ? (
            <CheckIcon className="size-3.5 shrink-0" aria-hidden />
          ) : (
            <CircleIcon className="size-3.5 shrink-0 opacity-50" aria-hidden />
          )}
          <span>{rule.label}</span>
        </li>
      ))}
    </ul>
  )
}
