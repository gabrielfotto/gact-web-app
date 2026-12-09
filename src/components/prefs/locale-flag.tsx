import type { AppLocale } from "@/lib/shared-prefs"
import { cn } from "cn"

type LocaleFlagProps = {
  locale: AppLocale
  className?: string
  title?: string
}

/** Compact BR / US flags for language menus. */
export function LocaleFlag({ locale, className, title }: LocaleFlagProps) {
  if (locale === "pt") {
    return (
      <svg
        viewBox="0 0 24 16"
        className={cn("size-4 shrink-0 rounded-[2px]", className)}
        aria-hidden={title ? undefined : true}
        role={title ? "img" : undefined}
      >
        {title ? <title>{title}</title> : null}
        <rect width="24" height="16" fill="#009c3b" rx="1.5" />
        <path d="M12 2.2 21.2 8 12 13.8 2.8 8Z" fill="#ffdf00" />
        <circle cx="12" cy="8" r="3.1" fill="#002776" />
        <path
          d="M9.2 8.7c.9-.7 2-.9 3.1-.7.8.1 1.5.4 2.1.8"
          fill="none"
          stroke="#fff"
          strokeWidth="0.7"
          strokeLinecap="round"
        />
      </svg>
    )
  }

  return (
    <svg
      viewBox="0 0 24 16"
      className={cn("size-4 shrink-0 rounded-[2px]", className)}
      aria-hidden={title ? undefined : true}
      role={title ? "img" : undefined}
    >
      {title ? <title>{title}</title> : null}
      <rect width="24" height="16" fill="#b22234" rx="1.5" />
      <path
        fill="#fff"
        d="M0 1.8h24v1.45H0zm0 2.9h24v1.45H0zm0 2.9h24v1.45H0zm0 2.9h24v1.45H0zm0 2.9h24V15H0z"
      />
      <rect width="10.2" height="8.6" fill="#3c3b6e" />
      <g fill="#fff">
        <circle cx="1.5" cy="1.2" r="0.35" />
        <circle cx="3.3" cy="1.2" r="0.35" />
        <circle cx="5.1" cy="1.2" r="0.35" />
        <circle cx="6.9" cy="1.2" r="0.35" />
        <circle cx="8.7" cy="1.2" r="0.35" />
        <circle cx="2.4" cy="2.3" r="0.35" />
        <circle cx="4.2" cy="2.3" r="0.35" />
        <circle cx="6" cy="2.3" r="0.35" />
        <circle cx="7.8" cy="2.3" r="0.35" />
        <circle cx="1.5" cy="3.4" r="0.35" />
        <circle cx="3.3" cy="3.4" r="0.35" />
        <circle cx="5.1" cy="3.4" r="0.35" />
        <circle cx="6.9" cy="3.4" r="0.35" />
        <circle cx="8.7" cy="3.4" r="0.35" />
        <circle cx="2.4" cy="4.5" r="0.35" />
        <circle cx="4.2" cy="4.5" r="0.35" />
        <circle cx="6" cy="4.5" r="0.35" />
        <circle cx="7.8" cy="4.5" r="0.35" />
        <circle cx="1.5" cy="5.6" r="0.35" />
        <circle cx="3.3" cy="5.6" r="0.35" />
        <circle cx="5.1" cy="5.6" r="0.35" />
        <circle cx="6.9" cy="5.6" r="0.35" />
        <circle cx="8.7" cy="5.6" r="0.35" />
        <circle cx="2.4" cy="6.7" r="0.35" />
        <circle cx="4.2" cy="6.7" r="0.35" />
        <circle cx="6" cy="6.7" r="0.35" />
        <circle cx="7.8" cy="6.7" r="0.35" />
        <circle cx="1.5" cy="7.6" r="0.35" />
        <circle cx="3.3" cy="7.6" r="0.35" />
        <circle cx="5.1" cy="7.6" r="0.35" />
        <circle cx="6.9" cy="7.6" r="0.35" />
        <circle cx="8.7" cy="7.6" r="0.35" />
      </g>
    </svg>
  )
}
