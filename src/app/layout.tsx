import { ObserveRoutes } from "@nestjs/observe-browser/next"
import type { Metadata } from "next"
import { IBM_Plex_Mono, Outfit, Plus_Jakarta_Sans } from "next/font/google"

import { QueryProvider } from "@/components/providers/query-provider"
import { Toaster } from "@/components/ui/sonner"
import { BRAND_NAME, PRODUCT_NAME } from "@/lib/copy"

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
    "Conta digital para depósitos, transferências e extrato — GACT",
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`dark ${sans.variable} ${heading.variable} ${mono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body
        className="flex min-h-full flex-col bg-background font-sans text-foreground"
        suppressHydrationWarning
      >
        <ObserveRoutes />
        <QueryProvider>
          {children}
          <Toaster richColors closeButton position="top-center" />
        </QueryProvider>
      </body>
    </html>
  )
}
