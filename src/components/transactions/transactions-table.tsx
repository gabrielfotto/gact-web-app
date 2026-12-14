"use client"

import { Undo2Icon } from "lucide-react"

import { useLocale } from "@/components/providers/locale-provider"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { EmptyState } from "@/components/ui/empty-state"
import { Skeleton } from "@/components/ui/skeleton"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import type { Transaction } from "@/lib/api/types"
import { LOCALE_HTML_LANG } from "@/lib/shared-prefs"
import { formatBrl, signedDelta } from "@/lib/money"
import {
  canRequestReturn,
  canRequestReverse,
  isAlreadyReversed,
  OPERATION_MESSAGE_KEYS,
  STATUS_MESSAGE_KEYS,
} from "@/lib/transactions/labels"

type TransactionsTableProps = {
  items: Transaction[]
  loading?: boolean
  filtered?: boolean
  onReverse?: (transaction: Transaction) => void
  onDeposit?: () => void
  onClearFilter?: () => void
}

function AmountCell({ transaction }: { transaction: Transaction }) {
  const delta = signedDelta(
    transaction.walletBalanceBefore,
    transaction.walletBalanceAfter,
  )

  return (
    <span
      className={
        delta.tone === "credit"
          ? "font-medium text-emerald-700 dark:text-emerald-400"
          : delta.tone === "debit"
            ? "font-medium text-destructive"
            : "font-medium"
      }
    >
      {delta.label}
    </span>
  )
}

export function TransactionsTable({
  items,
  loading = false,
  filtered = false,
  onReverse,
  onDeposit,
  onClearFilter,
}: TransactionsTableProps) {
  const { locale, t } = useLocale()

  function formatDate(value: string) {
    return new Intl.DateTimeFormat(LOCALE_HTML_LANG[locale], {
      dateStyle: "short",
      timeStyle: "short",
    }).format(new Date(value))
  }

  function TransactionActions({
    transaction,
    allItems,
  }: {
    transaction: Transaction
    allItems: Transaction[]
  }) {
    const alreadyHandled = isAlreadyReversed(transaction, allItems)
    const reversible = canRequestReverse(transaction) && !alreadyHandled
    const returnable = canRequestReturn(transaction) && !alreadyHandled

    if (!reversible && !returnable) {
      return <span className="text-muted-foreground">—</span>
    }

    return (
      <Button
        variant="ghost"
        size="sm"
        onClick={() => onReverse?.(transaction)}
      >
        <Undo2Icon />
        {t(returnable ? "transactions.return" : "transactions.reverse")}
      </Button>
    )
  }

  if (loading) {
    return (
      <div className="space-y-3">
        <Skeleton className="h-24 w-full sm:h-10" />
        <Skeleton className="h-24 w-full sm:h-10" />
        <Skeleton className="h-24 w-full sm:h-10" />
      </div>
    )
  }

  if (items.length === 0) {
    if (filtered) {
      return (
        <EmptyState
          title={t("transactions.emptyFilteredTitle")}
          description={t("transactions.emptyFilteredDescription")}
          actionLabel={onClearFilter ? t("transactions.clearFilter") : undefined}
          onAction={onClearFilter}
        />
      )
    }

    return (
      <EmptyState
        title={t("transactions.emptyTitle")}
        description={t("transactions.emptyDescription")}
        actionLabel={onDeposit ? t("transactions.deposit") : undefined}
        onAction={onDeposit}
      />
    )
  }

  return (
    <>
      <div className="space-y-3 md:hidden">
        {items.map((transaction) => (
          <article
            key={transaction.id}
            className="rounded-xl border bg-card p-4 text-sm"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="font-medium">
                  {t(OPERATION_MESSAGE_KEYS[transaction.operation])}
                </p>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {formatDate(transaction.createdAt)}
                </p>
              </div>
              <Badge
                variant={
                  transaction.status === "success" ? "secondary" : "outline"
                }
              >
                {t(STATUS_MESSAGE_KEYS[transaction.status])}
              </Badge>
            </div>
            <div className="mt-3 flex items-end justify-between gap-3">
              <div className="space-y-1">
                <AmountCell transaction={transaction} />
                <p className="text-xs text-muted-foreground">
                  {t("transactions.before")}:{" "}
                  {formatBrl(transaction.walletBalanceBefore)}
                </p>
                <p className="text-xs text-muted-foreground">
                  {t("transactions.after")}:{" "}
                  {formatBrl(transaction.walletBalanceAfter)}
                </p>
              </div>
              <TransactionActions
                transaction={transaction}
                allItems={items}
              />
            </div>
          </article>
        ))}
      </div>

      <div className="hidden rounded-xl border md:block">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>{t("transactions.date")}</TableHead>
              <TableHead>{t("transactions.movement")}</TableHead>
              <TableHead>{t("transactions.amount")}</TableHead>
              <TableHead>{t("transactions.balanceBefore")}</TableHead>
              <TableHead>{t("transactions.balanceAfter")}</TableHead>
              <TableHead>{t("transactions.status")}</TableHead>
              <TableHead className="text-right">
                {t("transactions.actions")}
              </TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {items.map((transaction) => (
              <TableRow key={transaction.id}>
                <TableCell className="whitespace-nowrap text-muted-foreground">
                  {formatDate(transaction.createdAt)}
                </TableCell>
                <TableCell className="font-medium">
                  {t(OPERATION_MESSAGE_KEYS[transaction.operation])}
                </TableCell>
                <TableCell>
                  <AmountCell transaction={transaction} />
                </TableCell>
                <TableCell>
                  {formatBrl(transaction.walletBalanceBefore)}
                </TableCell>
                <TableCell>
                  {formatBrl(transaction.walletBalanceAfter)}
                </TableCell>
                <TableCell>
                  <Badge
                    variant={
                      transaction.status === "success" ? "secondary" : "outline"
                    }
                  >
                    {t(STATUS_MESSAGE_KEYS[transaction.status])}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  <TransactionActions
                    transaction={transaction}
                    allItems={items}
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </>
  )
}
