import { ObserveRoutes } from "@nestjs/observe-browser/next"
import type { Metadata } from "next"
import { IBM_Plex_Mono, Outfit, Plus_Jakarta_Sans } from "next/font/google"

import { LocaleProvider } from "@/components/providers/locale-provider"
import { QueryProvider } from "@/components/providers/query-provider"
import { ThemeProvider } from "@/components/providers/theme-provider"
import { Toaster } from "@/components/ui/sonner"
import { BRAND_NAME, PRODUCT_NAME } from "@/lib/copy"
import {
  LOCALE_BOOTSTRAP_SCRIPT,
  THEME_BOOTSTRAP_SCRIPT,
} from "@/lib/shared-prefs"

import "./globals.css"

const sans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
})

const heading = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
})

const mono = IBM_Plex_Mono({
  variable: "--font-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
})

export const metadata: Metadata = {
  title: `${BRAND_NAME} · ${PRODUCT_NAME}`,
  description:
    "Conta digital para depósitos, transferências e extrato — GACT / Digital account for deposits, transfers and statement",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${sans.variable} ${heading.variable} ${mono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{ __html: THEME_BOOTSTRAP_SCRIPT }}
        />
        <script
          dangerouslySetInnerHTML={{ __html: LOCALE_BOOTSTRAP_SCRIPT }}
        />
      </head>
      <body
        className="flex min-h-full flex-col bg-background font-sans text-foreground"
        suppressHydrationWarning
      >
        <ObserveRoutes />
        <ThemeProvider>
          <LocaleProvider>
            <QueryProvider>
              {children}
              <Toaster richColors closeButton position="top-center" />
            </QueryProvider>
          </LocaleProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
