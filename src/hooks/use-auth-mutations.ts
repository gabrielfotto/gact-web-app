"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"

import {
  confirmDisableEmailTwoFactor,
  confirmEnableEmailTwoFactor,
  requestDisableEmailTwoFactor,
  requestEnableEmailTwoFactor,
  requestPasswordRecovery,
  resendEmailTwoFactor,
  resetPassword,
  signIn,
  signOut,
  signUp,
  verifyEmailTwoFactor,
} from "@/lib/api/auth"
import { queryKeys } from "@/lib/query-keys"

export function useSignIn() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: signIn,
    onSuccess: async (result) => {
      if (!("twoFactorRequired" in result)) {
        await queryClient.invalidateQueries({ queryKey: queryKeys.auth.me })
      }
    },
  })
}

export function useSignUp() {
  return useMutation({
    mutationFn: signUp,
  })
}

export function useSignOut() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: signOut,
    onSuccess: () => {
      queryClient.clear()
    },
  })
}

export function usePasswordRecovery() {
  return useMutation({
    mutationFn: requestPasswordRecovery,
  })
}

export function usePasswordReset() {
  return useMutation({
    mutationFn: resetPassword,
  })
}

export function useVerifyEmailTwoFactor() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: verifyEmailTwoFactor,
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: queryKeys.auth.me })
    },
  })
}

export function useResendEmailTwoFactor() {
  return useMutation({
    mutationFn: resendEmailTwoFactor,
  })
}

function invalidateMe(queryClient: ReturnType<typeof useQueryClient>) {
  return queryClient.invalidateQueries({ queryKey: queryKeys.auth.me })
}

export function useRequestEnableEmailTwoFactor() {
  return useMutation({ mutationFn: requestEnableEmailTwoFactor })
}

export function useConfirmEnableEmailTwoFactor() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: confirmEnableEmailTwoFactor,
    onSuccess: async () => {
      await invalidateMe(queryClient)
    },
  })
}

export function useRequestDisableEmailTwoFactor() {
  return useMutation({ mutationFn: requestDisableEmailTwoFactor })
}

export function useConfirmDisableEmailTwoFactor() {
  const queryClient = useQueryClient()
  return useMutation({
    mutationFn: confirmDisableEmailTwoFactor,
    onSuccess: async () => {
      await invalidateMe(queryClient)
    },
  })
}
