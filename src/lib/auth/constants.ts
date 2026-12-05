/** Flag não-httpOnly só para o middleware do Next (não contém JWT). */
export const SESSION_FLAG_COOKIE = "gact_signed_in"

export const PASSWORD_PATTERN =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[^A-Za-z0-9]).{12,}$/

export const PASSWORD_HINT =
  "Use no mínimo 12 caracteres, com maiúscula, minúscula, número e símbolo"
