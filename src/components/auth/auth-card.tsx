import { cn } from "cn"

import { Card } from "@/components/ui/card"

export function AuthCard({
  className,
  ...props
}: React.ComponentProps<typeof Card>) {
  return (
    <Card
      className={cn(
        "w-full rounded-2xl bg-card/90 py-5 ring-1 ring-border/70 shadow-[0_1px_0_0_rgba(255,255,255,0.06)_inset,0_24px_48px_-28px_rgba(0,0,0,0.35)] dark:shadow-[0_1px_0_0_rgba(255,255,255,0.06)_inset,0_24px_48px_-28px_rgba(0,0,0,0.75)] *:data-[slot=card-footer]:bg-muted/30",
        className,
      )}
      {...props}
    />
  )
}
