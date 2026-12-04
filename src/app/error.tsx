"use client"

import { useObserveError } from "@nestjs/observe-browser/next"
import Link from "next/link"

export default function Error({
  error,
}: {
  error: Error & { digest?: string }
}) {
  useObserveError(error)

  return (
    <div className="flex flex-1 flex-col items-center justify-center gap-3 px-4 py-16 text-center">
      <h1 className="font-heading text-xl font-semibold">Algo deu errado</h1>
      <p className="max-w-sm text-sm text-muted-foreground">
        Não foi possível carregar esta página.
      </p>
      <Link
        href="/"
        className="text-sm font-medium underline-offset-4 hover:underline"
      >
        Voltar ao início
      </Link>
    </div>
  )
}
