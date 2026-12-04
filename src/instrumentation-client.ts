import { initObserve } from "@nestjs/observe-browser/next"

const publicKey = process.env.NEXT_PUBLIC_OBSERVE_KEY
const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:3000"
const release = process.env.NEXT_PUBLIC_OBSERVE_RELEASE

if (publicKey) {
  initObserve({
    publicKey,
    environment: process.env.NODE_ENV,
    ...(release ? { release } : {}),
    tracePropagationTargets: [
      typeof location !== "undefined" ? location.origin : "",
      apiUrl,
    ].filter(Boolean),
  })
}
