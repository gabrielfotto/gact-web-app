"use client"

import { format, parseISO } from "date-fns"
import { ptBR } from "date-fns/locale"
import { CalendarIcon } from "lucide-react"
import type { DateRange } from "react-day-picker"

import { Button } from "@/components/ui/button"
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field"
import { Calendar } from "@/components/ui/calendar"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

export type DateRangeFilter = {
  from?: string
  to?: string
}

type TransactionsDateFilterProps = {
  value: DateRangeFilter
  draft: DateRangeFilter
  error?: string | null
  onDraftChange: (next: DateRangeFilter) => void
  onApply: () => void
  onClear: () => void
  disabled?: boolean
}

function toDateRange(value: DateRangeFilter): DateRange | undefined {
  if (!value.from && !value.to) {
    return undefined
  }

  return {
    from: value.from ? parseISO(value.from) : undefined,
    to: value.to ? parseISO(value.to) : undefined,
  }
}

function formatRangeLabel(range: DateRange | undefined) {
  if (!range?.from) {
    return "Selecionar período"
  }

  if (!range.to) {
    return format(range.from, "dd MMM yyyy", { locale: ptBR })
  }

  return `${format(range.from, "dd MMM yyyy", { locale: ptBR })} - ${format(
    range.to,
    "dd MMM yyyy",
    { locale: ptBR },
  )}`
}

export function TransactionsDateFilter({
  value,
  draft,
  error,
  onDraftChange,
  onApply,
  onClear,
  disabled = false,
}: TransactionsDateFilterProps) {
  const hasActiveFilter = Boolean(value.from || value.to)
  const hasDraft = Boolean(draft.from || draft.to)
  const selectedRange = toDateRange(draft)

  return (
    <form
      className="flex flex-col gap-3 rounded-xl border bg-card/40 p-3 sm:p-4"
      onSubmit={(event) => {
        event.preventDefault()
        onApply()
      }}
    >
      <FieldGroup className="gap-3 sm:grid sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
        <Field data-invalid={Boolean(error) || undefined}>
          <FieldLabel htmlFor="transactions-date-range">Período</FieldLabel>
          <Popover>
            <PopoverTrigger
              render={
                <Button
                  id="transactions-date-range"
                  type="button"
                  variant="outline"
                  data-empty={!draft.from && !draft.to}
                  className="justify-start text-left font-normal data-[empty=true]:text-muted-foreground"
                  disabled={disabled}
                />
              }
            >
              <CalendarIcon />
              {formatRangeLabel(selectedRange)}
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0" align="start">
              <Calendar
                mode="range"
                numberOfMonths={2}
                defaultMonth={selectedRange?.from}
                selected={selectedRange}
                onSelect={(range) =>
                  onDraftChange({
                    from: range?.from
                      ? format(range.from, "yyyy-MM-dd")
                      : undefined,
                    to: range?.to ? format(range.to, "yyyy-MM-dd") : undefined,
                  })
                }
              />
            </PopoverContent>
          </Popover>
        </Field>

        <div className="flex gap-2">
          <Button
            type="submit"
            size="sm"
            className="flex-1 sm:flex-none"
            disabled={disabled}
          >
            Filtrar
          </Button>
          <Button
            type="button"
            variant="outline"
            size="sm"
            className="flex-1 sm:flex-none"
            onClick={onClear}
            disabled={disabled || (!hasActiveFilter && !hasDraft)}
          >
            Limpar
          </Button>
        </div>
      </FieldGroup>

      {error ? <FieldError>{error}</FieldError> : null}
    </form>
  )
}
