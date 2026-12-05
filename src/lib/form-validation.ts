import type { FormEvent } from "react"

/** Mensagens de constraint validation do HTML5 em pt-BR. */

export function clearCustomValidity(
  event: FormEvent<HTMLInputElement | HTMLTextAreaElement>,
) {
  event.currentTarget.setCustomValidity("")
}

export function setPtBrCustomValidity(
  event: FormEvent<HTMLInputElement | HTMLTextAreaElement>,
) {
  const el = event.currentTarget
  el.setCustomValidity("")
  if (el.validity.valid) {
    return
  }

  if (el.validity.valueMissing) {
    el.setCustomValidity("Preencha este campo.")
    return
  }

  if (el.validity.typeMismatch) {
    el.setCustomValidity(
      el instanceof HTMLInputElement && el.type === "email"
        ? "Informe um e-mail válido."
        : "Informe um valor válido.",
    )
    return
  }

  if (el.validity.tooShort) {
    el.setCustomValidity(
      `Use no mínimo ${el.minLength} caracteres (você usou ${el.value.length}).`,
    )
    return
  }

  if (el.validity.tooLong) {
    el.setCustomValidity(
      `Use no máximo ${el.maxLength} caracteres (você usou ${el.value.length}).`,
    )
    return
  }

  if (el.validity.patternMismatch) {
    el.setCustomValidity(el.title || "O valor não está no formato esperado.")
    return
  }

  if (el.validity.rangeUnderflow) {
    const min =
      el instanceof HTMLInputElement ? el.min : undefined
    el.setCustomValidity(
      min ? `O valor mínimo é ${min}.` : "Valor abaixo do permitido.",
    )
    return
  }

  if (el.validity.rangeOverflow) {
    const max =
      el instanceof HTMLInputElement ? el.max : undefined
    el.setCustomValidity(
      max ? `O valor máximo é ${max}.` : "Valor acima do permitido.",
    )
    return
  }

  if (el.validity.stepMismatch) {
    el.setCustomValidity("Informe um valor válido para este campo.")
    return
  }

  el.setCustomValidity("Verifique este campo.")
}
