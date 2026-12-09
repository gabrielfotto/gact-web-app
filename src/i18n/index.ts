import type { AppLocale } from "@/lib/shared-prefs"

import { en } from "./messages/en"
import { pt, type Messages } from "./messages/pt"

export type { Messages }

export const messagesByLocale: Record<AppLocale, Messages> = {
  pt,
  en,
}

type Join<K, P> = K extends string
  ? P extends string
    ? `${K}.${P}`
    : never
  : never

type Leaves<T> = T extends string
  ? never
  : {
      [K in keyof T & string]: T[K] extends string
        ? K
        : Join<K, Leaves<T[K]>>
    }[keyof T & string]

export type MessageKey = Leaves<Messages>

function getByPath(obj: unknown, path: string): string | undefined {
  const parts = path.split(".")
  let current: unknown = obj
  for (const part of parts) {
    if (current == null || typeof current !== "object") {
      return undefined
    }
    current = (current as Record<string, unknown>)[part]
  }
  return typeof current === "string" ? current : undefined
}

export function translate(
  locale: AppLocale,
  key: MessageKey,
  params?: Record<string, string | number>,
): string {
  const template =
    getByPath(messagesByLocale[locale], key) ??
    getByPath(messagesByLocale.pt, key) ??
    key

  if (!params) {
    return template
  }

  return Object.entries(params).reduce(
    (result, [name, value]) =>
      result.replaceAll(`{${name}}`, String(value)),
    template,
  )
}
