import type { ApiErrorBody } from "@/lib/api/types"

export class ApiError extends Error {
  readonly statusCode: number
  readonly messages: string[]
  readonly errorCode?: string

  constructor(
    statusCode: number,
    message: string | string[],
    errorCode?: string,
  ) {
    const messages = Array.isArray(message) ? message : [message]
    super(messages.join(" "))
    this.name = "ApiError"
    this.statusCode = statusCode
    this.messages = messages
    this.errorCode = errorCode
  }
}

export function parseApiErrorBody(body: unknown): ApiErrorBody | null {
  if (!body || typeof body !== "object") {
    return null
  }

  const record = body as Record<string, unknown>
  const statusCode =
    typeof record.statusCode === "number" ? record.statusCode : undefined
  const message = record.message

  if (
    statusCode === undefined ||
    (typeof message !== "string" && !Array.isArray(message))
  ) {
    return null
  }

  return {
    statusCode,
    message: message as string | string[],
    error: typeof record.error === "string" ? record.error : undefined,
    errorCode:
      typeof record.errorCode === "string" ? record.errorCode : undefined,
  }
}

export function getErrorMessage(error: unknown, fallback: string): string {
  if (error instanceof ApiError) {
    return error.message
  }

  if (error instanceof Error && error.message) {
    return error.message
  }

  return fallback
}
