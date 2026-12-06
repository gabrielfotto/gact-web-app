"use client"

import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { LogOutIcon, SettingsIcon } from "lucide-react"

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
import { Skeleton } from "@/components/ui/skeleton"
import { useSignOut } from "@/hooks/use-auth-mutations"
import { getErrorMessage } from "@/lib/api/errors"
import { BRAND_NAME } from "@/lib/copy"
import type { UserResponse } from "@/lib/api/types"

type AppHeaderProps = {
  user: UserResponse | null
  loading?: boolean
}

function initials(name: string) {
  const parts = name.trim().split(/\s+/).filter(Boolean).slice(0, 2)
  const letters = parts.map((part) => part[0]?.toUpperCase() ?? "").join("")
  return letters || "C"
}

export function AppHeader({ user, loading = false }: AppHeaderProps) {
  const router = useRouter()
  const signOutMutation = useSignOut()

  async function onSignOut() {
    try {
      await signOutMutation.mutateAsync()
      router.replace("/login?logout=1")
      router.refresh()
    } catch (error) {
      toast.error(getErrorMessage(error, "Não foi possível encerrar o acesso"))
    }
  }

  return (
    <header className="border-b bg-card">
      <div className="mx-auto flex h-14 w-full max-w-5xl items-center justify-between gap-4 px-4">
        <p className="truncate text-sm font-medium">{BRAND_NAME}</p>

        {loading || !user ? (
          <Skeleton className="size-9 rounded-full" />
        ) : (
          <DropdownMenu>
            <DropdownMenuTrigger
              render={
                <Button
                  variant="outline"
                  size="icon"
                  className="rounded-full"
                  aria-label="Abrir menu da conta"
                />
              }
            >
              {initials(user.name)}
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-56">
              <DropdownMenuGroup>
                <DropdownMenuLabel className="font-normal">
                  <span className="block truncate text-sm text-foreground">
                    {user.name}
                  </span>
                  <span className="block truncate text-xs">{user.email}</span>
                </DropdownMenuLabel>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuItem onClick={() => router.push("/settings")}>
                  <SettingsIcon />
                  Configurações
                </DropdownMenuItem>
              </DropdownMenuGroup>
              <DropdownMenuSeparator />
              <DropdownMenuGroup>
                <DropdownMenuItem
                  variant="destructive"
                  disabled={signOutMutation.isPending}
                  onClick={() => void onSignOut()}
                >
                  <LogOutIcon />
                  {signOutMutation.isPending ? "Saindo…" : "Sair"}
                </DropdownMenuItem>
              </DropdownMenuGroup>
            </DropdownMenuContent>
          </DropdownMenu>
        )}
      </div>
    </header>
  )
}
