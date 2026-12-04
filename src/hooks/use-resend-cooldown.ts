"use client"

import { useCallback, useEffect, useState } from "react"

const COOLDOWN_MS = 30_000
const STORAGE_PREFIX = "gact:email-2fa-resend:"

function storageKey(challengeId: string) {
  return `${STORAGE_PREFIX}${challengeId}`
}

function readEndsAt(challengeId: string): number | null {
  if (typeof window === "undefined") return null
  const raw = window.localStorage.getItem(storageKey(challengeId))
  if (!raw) return null
  const endsAt = Number(raw)
  if (!Number.isFinite(endsAt)) {
    window.localStorage.removeItem(storageKey(challengeId))
    return null
  }
  if (endsAt <= Date.now()) {
    window.localStorage.removeItem(storageKey(challengeId))
    return null
  }
  return endsAt
}

function secondsUntil(endsAt: number | null): number {
  if (!endsAt) return 0
  return Math.max(0, Math.ceil((endsAt - Date.now()) / 1000))
}

export function useResendCooldown(challengeId: string | null) {
  const [endsAt, setEndsAt] = useState<number | null>(null)
  const [secondsLeft, setSecondsLeft] = useState(0)

  useEffect(() => {
    if (!challengeId) {
      setEndsAt(null)
      setSecondsLeft(0)
      return
    }

    const stored = readEndsAt(challengeId)
    setEndsAt(stored)
    setSecondsLeft(secondsUntil(stored))
  }, [challengeId])

  useEffect(() => {
    if (!endsAt || !challengeId) return

    const tick = () => {
      const left = secondsUntil(endsAt)
      setSecondsLeft(left)
      if (left <= 0) {
        window.localStorage.removeItem(storageKey(challengeId))
        setEndsAt(null)
      }
    }

    tick()
    const id = window.setInterval(tick, 1000)
    return () => window.clearInterval(id)
  }, [endsAt, challengeId])

  const start = useCallback(
    (id?: string) => {
      const key = id ?? challengeId
      if (!key) return
      const nextEndsAt = Date.now() + COOLDOWN_MS
      window.localStorage.setItem(storageKey(key), String(nextEndsAt))
      setEndsAt(nextEndsAt)
      setSecondsLeft(secondsUntil(nextEndsAt))
    },
    [challengeId],
  )

  return {
    secondsLeft,
    isCoolingDown: secondsLeft > 0,
    start,
  }
}
