import { apiRequest } from "@/lib/api/client"
import type {
  CreateUserInput,
  PasswordRecoveryResult,
  RequestPasswordRecoveryInput,
  ResetPasswordInput,
  SessionResponse,
  SignInInput,
  SignInResult,
  UserResponse,
} from "@/lib/api/types"
import { clearSignedIn, markSignedIn } from "@/lib/auth/session-flag"

export async function signUp(input: CreateUserInput): Promise<UserResponse> {
  return apiRequest<UserResponse>("/users", {
    method: "POST",
    body: input,
  })
}

export async function signIn(input: SignInInput): Promise<SignInResult> {
  const result = await apiRequest<SignInResult>("/users/sign-in", {
    method: "POST",
    body: input,
  })
  if ("expiresIn" in result && !("twoFactorRequired" in result)) {
    markSignedIn()
  }
  return result
}

export async function verifyEmailTwoFactor(input: {
  challengeId: string
  pin: string
}): Promise<SessionResponse> {
  const session = await apiRequest<SessionResponse>("/users/sign-in/email-pin", {
    method: "POST",
    body: input,
  })
  markSignedIn()
  return session
}

export async function resendEmailTwoFactor(
  challengeId: string,
): Promise<PasswordRecoveryResult> {
  return apiRequest<PasswordRecoveryResult>("/users/sign-in/email-pin/resend", {
    method: "POST",
    body: { challengeId },
  })
}

export async function requestEnableEmailTwoFactor(
  password: string,
): Promise<PasswordRecoveryResult> {
  return apiRequest<PasswordRecoveryResult>(
    "/users/me/email-two-factor/enable",
    { method: "POST", auth: true, body: { password } },
  )
}

export async function confirmEnableEmailTwoFactor(pin: string): Promise<void> {
  return apiRequest<void>("/users/me/email-two-factor/confirm", {
    method: "POST",
    auth: true,
    body: { pin },
  })
}

export async function requestDisableEmailTwoFactor(
  password: string,
): Promise<PasswordRecoveryResult> {
  return apiRequest<PasswordRecoveryResult>(
    "/users/me/email-two-factor/disable",
    { method: "POST", auth: true, body: { password } },
  )
}

export async function confirmDisableEmailTwoFactor(pin: string): Promise<void> {
  return apiRequest<void>("/users/me/email-two-factor/disable/confirm", {
    method: "POST",
    auth: true,
    body: { pin },
  })
}

export async function signOut(): Promise<void> {
  try {
    await apiRequest<void>("/users/token/revoke", {
      method: "POST",
      skipRefresh: true,
    })
  } finally {
    clearSignedIn()
  }
}

export async function getMe(): Promise<UserResponse> {
  return apiRequest<UserResponse>("/users/me", { auth: true })
}

export async function requestPasswordRecovery(
  input: RequestPasswordRecoveryInput,
): Promise<PasswordRecoveryResult> {
  return apiRequest<PasswordRecoveryResult>("/users/password-recovery", {
    method: "POST",
    body: input,
  })
}

export async function resetPassword(input: ResetPasswordInput): Promise<void> {
  return apiRequest<void>("/users/password-reset", {
    method: "POST",
    body: input,
  })
}
