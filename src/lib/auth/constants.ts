export const ACCESS_TOKEN_COOKIE = "gact_access"
export const REFRESH_TOKEN_COOKIE = "gact_refresh"

/** Alinhado a REFRESH_TOKEN_TTL=30d do Nest. */
export const REFRESH_TOKEN_MAX_AGE_SECONDS = 30 * 24 * 60 * 60

export const PASSWORD_PATTERN =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{12,}$/

export const PASSWORD_HINT =
  "Use no mínimo 12 caracteres, com maiúscula, minúscula, número e símbolo"
