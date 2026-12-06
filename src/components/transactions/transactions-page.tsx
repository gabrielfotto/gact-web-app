"use client"

import { useMemo, useState } from "react"
import { ArrowDownToLineIcon, ArrowLeftRightIcon } from "lucide-react"
import { toast } from "sonner"

import { DepositDialog } from "@/components/transactions/deposit-dialog"
import { ReverseDialog } from "@/components/transactions/reverse-dialog"
import {
  TransactionsDateFilter,
  type DateRangeFilter,
} from "@/components/transactions/transactions-date-filter"
import { TransferDialog } from "@/components/transactions/transfer-dialog"
import { TransactionsTable } from "@/components/transactions/transactions-table"
import { WalletCard } from "@/components/transactions/wallet-card"
import { Button } from "@/components/ui/button"
import { ErrorState } from "@/components/ui/error-state"
import { useMyWallet } from "@/hooks/use-my-wallet"
import { useTransactions } from "@/hooks/use-transactions"
import { getErrorMessage } from "@/lib/api/errors"
import type { Transaction } from "@/lib/api/types"

function validateDateRange(range: DateRangeFilter): string | null {
  if (range.from && range.to && range.from > range.to) {
    return "A data inicial deve ser anterior ou igual à data final"
  }
  return null
}

export function TransactionsPage() {
  const walletQuery = useMyWallet()
  const [dateFilter, setDateFilter] = useState<DateRangeFilter>({})
  const [dateDraft, setDateDraft] = useState<DateRangeFilter>({})
  const [dateError, setDateError] = useState<string | null>(null)
  const transactionsQuery = useTransactions(dateFilter)
  const [depositOpen, setDepositOpen] = useState(false)
  const [transferOpen, setTransferOpen] = useState(false)
  const [reverseTarget, setReverseTarget] = useState<Transaction | null>(null)

  const items = useMemo(
    () =>
      transactionsQuery.data?.pages.flatMap((page) => page.items) ?? [],
    [transactionsQuery.data],
  )

  const hasDateFilter = Boolean(dateFilter.from || dateFilter.to)
  const loading =
    walletQuery.isLoading ||
    (transactionsQuery.isLoading && !transactionsQuery.data)
  const queryError = walletQuery.error ?? transactionsQuery.error
  const error = queryError
    ? getErrorMessage(
        queryError,
        "Não foi possível carregar os dados da conta",
      )
    : null

  function applyDateFilter() {
    const nextError = validateDateRange(dateDraft)
    setDateError(nextError)
    if (nextError) {
      return
    }
    setDateFilter({
      from: dateDraft.from,
      to: dateDraft.to,
    })
  }

  function clearDateFilter() {
    setDateDraft({})
    setDateFilter({})
    setDateError(null)
  }

  async function onRefresh() {
    try {
      await Promise.all([
        walletQuery.refetch(),
        transactionsQuery.refetch(),
      ])
    } catch (err) {
      toast.error(
        getErrorMessage(err, "Não foi possível atualizar os dados da conta"),
      )
    }
  }

  async function onLoadMore() {
    try {
      await transactionsQuery.fetchNextPage()
    } catch (err) {
      toast.error(
        getErrorMessage(err, "Não foi possível carregar mais movimentações"),
      )
    }
  }

  return (
    <div className="flex flex-1 flex-col gap-6">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex flex-col gap-1">
          <h1 className="font-heading text-2xl font-semibold tracking-tight">
            Extrato
          </h1>
          <p className="text-sm text-muted-foreground">
            Movimentações da conta, da mais recente para a mais antiga.
          </p>
        </div>
        <div className="grid grid-cols-2 gap-2 sm:flex sm:flex-wrap">
          <Button
            variant="outline"
            className="w-full sm:w-auto"
            onClick={() => setTransferOpen(true)}
            disabled={Boolean(error) && !loading}
          >
            <ArrowLeftRightIcon />
            Transferir
          </Button>
          <Button
            className="w-full sm:w-auto"
            onClick={() => setDepositOpen(true)}
            disabled={Boolean(error) && !loading}
          >
            <ArrowDownToLineIcon />
            Depositar
          </Button>
        </div>
      </div>

      {error && !loading ? (
        <ErrorState
          description={error}
          onRetry={() => void onRefresh()}
        />
      ) : (
        <>
          <WalletCard
            balance={walletQuery.data?.balance ?? null}
            addressId={walletQuery.data?.addressId ?? null}
            loading={walletQuery.isLoading}
          />

          <section className="flex flex-col gap-4">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-sm font-medium">Movimentações</h2>
              <Button
                variant="outline"
                size="sm"
                onClick={() => void onRefresh()}
                disabled={
                  walletQuery.isFetching || transactionsQuery.isFetching
                }
              >
                Atualizar
              </Button>
            </div>

            <TransactionsDateFilter
              value={dateFilter}
              draft={dateDraft}
              error={dateError}
              onDraftChange={(next) => {
                setDateDraft(next)
                if (dateError) {
                  setDateError(validateDateRange(next))
                }
              }}
              onApply={applyDateFilter}
              onClear={clearDateFilter}
              disabled={Boolean(error) && !loading}
            />

            <TransactionsTable
              items={items}
              loading={transactionsQuery.isLoading && !transactionsQuery.data}
              filtered={hasDateFilter}
              onReverse={setReverseTarget}
              onDeposit={() => setDepositOpen(true)}
              onClearFilter={hasDateFilter ? clearDateFilter : undefined}
            />

            {transactionsQuery.hasNextPage ? (
              <div className="flex justify-center">
                <Button
                  variant="outline"
                  className="w-full sm:w-auto"
                  onClick={() => void onLoadMore()}
                  disabled={transactionsQuery.isFetchingNextPage}
                >
                  {transactionsQuery.isFetchingNextPage
                    ? "Carregando…"
                    : "Carregar mais"}
                </Button>
              </div>
            ) : null}
          </section>
        </>
      )}

      <DepositDialog open={depositOpen} onOpenChange={setDepositOpen} />
      <TransferDialog open={transferOpen} onOpenChange={setTransferOpen} />
      <ReverseDialog
        transaction={reverseTarget}
        open={Boolean(reverseTarget)}
        onOpenChange={(open) => {
          if (!open) {
            setReverseTarget(null)
          }
        }}
      />
    </div>
  )
}
