/** Flag não-httpOnly só para o middleware do Next (não contém JWT). */
export const SESSION_FLAG_COOKIE = "gact_signed_in"

export const PASSWORD_PATTERN =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{12,}$/

export const PASSWORD_HINT =
  "Use no mínimo 12 caracteres, com maiúscula, minúscula, número e símbolo"

export const PASSWORD_RULES = [
  {
    id: "length",
    label: "No mínimo 12 caracteres",
    test: (password: string) => password.length >= 12,
  },
  {
    id: "upper",
    label: "Uma letra maiúscula",
    test: (password: string) => /[A-Z]/.test(password),
  },
  {
    id: "lower",
    label: "Uma letra minúscula",
    test: (password: string) => /[a-z]/.test(password),
  },
  {
    id: "digit",
    label: "Um número",
    test: (password: string) => /\d/.test(password),
  },
  {
    id: "symbol",
    label: "Um símbolo",
    test: (password: string) => /[^A-Za-z0-9]/.test(password),
  },
] as const

export type PasswordRuleId = (typeof PASSWORD_RULES)[number]["id"]

export function evaluatePasswordRules(password: string) {
  return PASSWORD_RULES.map((rule) => ({
    id: rule.id,
    label: rule.label,
    met: rule.test(password),
  }))
}

export function isPasswordValid(password: string) {
  return PASSWORD_PATTERN.test(password)
}
