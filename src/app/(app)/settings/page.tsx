import Link from "next/link"
import { ArrowLeftIcon } from "lucide-react"

import { TwoFactorSettings } from "@/components/settings/two-factor-settings"
import { Button } from "@/components/ui/button"

export default function SettingsPage() {
  return (
    <div className="mx-auto flex w-full max-w-lg flex-col gap-6">
      <div className="flex flex-col gap-4">
        <Button
          variant="ghost"
          size="sm"
          className="-ml-2 w-fit text-muted-foreground"
          nativeButton={false}
          render={<Link href="/" />}
        >
          <ArrowLeftIcon />
          Voltar
        </Button>
        <div className="flex flex-col gap-1">
          <h1 className="font-heading text-2xl font-semibold tracking-tight">
            Configurações
          </h1>
          <p className="text-sm text-muted-foreground">
            Segurança da conta e verificação em duas etapas.
          </p>
        </div>
      </div>
      <TwoFactorSettings />
    </div>
  )
}
