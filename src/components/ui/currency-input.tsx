"use client"

import { Input } from "@/components/ui/input"
import { centsDigitsToAmount, formatBrl } from "@/lib/money"

type CurrencyInputProps = Omit<
  React.ComponentProps<"input">,
  "type" | "value" | "onChange"
> & {
  value?: string
  onValueChange?: (value: string) => void
}

export function CurrencyInput({
  value = "",
  onValueChange,
  inputMode = "numeric",
  placeholder = "R$ 0,00",
  className,
  ...props
}: CurrencyInputProps) {
  const displayValue = value ? formatBrl(value) : ""

  return (
    <Input
      type="text"
      inputMode={inputMode}
      placeholder={placeholder}
      className={className}
      value={displayValue}
      onChange={(event) => {
        const digits = event.target.value.replace(/\D/g, "")
        onValueChange?.(centsDigitsToAmount(digits))
      }}
      {...props}
    />
  )
}
