const ZERO = BigInt(0)
const HUNDRED = BigInt(100)
const ONE = BigInt(1)

/** Positive amount with up to 2 decimal places (rejects 0 / 0.00). */
const POSITIVE_DECIMAL =
  /^(?:0\.(?:0[1-9]|[1-9]\d?)|[1-9]\d*(?:\.\d{1,2})?)$/

function parsePtBrFormNumber(raw: string | undefined | null): number | null {
  if (raw == null || String(raw).trim() === "") return null
  const s = String(raw).trim().replace(/[^\d,.-]/g, "")
  let t = s
  if (s.includes(",")) {
    t = s.replace(/\./g, "").replace(",", ".")
  } else if ((s.match(/\./g) ?? []).length > 1) {
    t = s.replace(/\./g, "")
  } else {
    t = s.replace(",", ".")
  }
  const n = Number(t)
  return Number.isFinite(n) ? n : null
}

/** Aceita `10,50` ou `10.50` e devolve o formato da API. */
export function normalizeMoneyInput(raw: string): string | null {
  const parsed = parsePtBrFormNumber(raw)
  if (parsed === null) {
    return null
  }
  const value = parsed.toFixed(2)
  if (!POSITIVE_DECIMAL.test(value)) {
    return null
  }
  return value
}

export function centsDigitsToAmount(digits: string): string {
  const sanitized = digits.replace(/\D/g, "")
  if (!sanitized) {
    return ""
  }

  const cents = BigInt(sanitized)
  return fromCents(cents)
}

/** Converte decimal string da API para centavos (BigInt). */
export function toCents(amount: string): bigint {
  const normalized = amount.trim()
  const match = /^(-?)(\d+)(?:\.(\d{0,2}))?$/.exec(normalized)
  if (!match) {
    throw new Error(`Valor monetário inválido: ${amount}`)
  }

  const sign = match[1] === "-" ? -ONE : ONE
  const whole = BigInt(match[2]!)
  const fraction = (match[3] ?? "").padEnd(2, "0").slice(0, 2)
  return sign * (whole * HUNDRED + BigInt(fraction || "0"))
}

export function fromCents(cents: bigint): string {
  const negative = cents < ZERO
  const absolute = negative ? -cents : cents
  const whole = absolute / HUNDRED
  const fraction = (absolute % HUNDRED).toString().padStart(2, "0")
  return `${negative ? "-" : ""}${whole}.${fraction}`
}

export function formatBrl(amount: string): string {
  const cents = toCents(amount)
  const negative = cents < ZERO
  const absolute = negative ? -cents : cents
  const whole = absolute / HUNDRED
  const fraction = (absolute % HUNDRED).toString().padStart(2, "0")
  const grouped = whole.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".")
  return `${negative ? "-" : ""}R$ ${grouped},${fraction}`
}

export function signedDelta(
  before: string,
  after: string,
): { cents: bigint; label: string; tone: "credit" | "debit" | "neutral" } {
  const cents = toCents(after) - toCents(before)
  if (cents === ZERO) {
    return { cents, label: formatBrl("0.00"), tone: "neutral" }
  }

  const formatted = formatBrl(fromCents(cents < ZERO ? -cents : cents))
  return {
    cents,
    label: `${cents > ZERO ? "+" : "-"}${formatted}`,
    tone: cents > ZERO ? "credit" : "debit",
  }
}
