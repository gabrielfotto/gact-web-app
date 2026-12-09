"use client"

import { useObserveError } from "@nestjs/observe-browser/next"

import "./globals.css"

export default function GlobalError({
  error,
}: {
  error: Error & { digest?: string }
}) {
  useObserveError(error)

  return (
    <html lang="pt-BR" className="h-full">
      <body className="flex min-h-full flex-col items-center justify-center gap-3 bg-background px-4 py-16 text-center font-sans text-foreground">
        <h1 className="font-heading text-xl font-semibold">Algo deu errado</h1>
        <p className="max-w-sm text-sm text-muted-foreground">
          Não foi possível carregar esta página. / This page could not be loaded.
        </p>
        <a
          href="/"
          className="text-sm font-medium underline-offset-4 hover:underline"
        >
          Voltar ao início / Back to home
        </a>
      </body>
    </html>
  )
}
