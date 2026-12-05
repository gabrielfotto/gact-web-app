import { NextResponse, type NextRequest } from "next/server"
import { SESSION_FLAG_COOKIE } from "@/lib/auth/constants"

const AUTH_PATHS = new Set([
  "/login",
  "/signup",
  "/password-recovery",
  "/password-reset",
])

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl
  const hasSession = Boolean(request.cookies.get(SESSION_FLAG_COOKIE)?.value)
  const isAuthPath = AUTH_PATHS.has(pathname)

  if (!hasSession && !isAuthPath) {
    const loginUrl = request.nextUrl.clone()
    loginUrl.pathname = "/login"
    loginUrl.searchParams.set("next", pathname)
    return NextResponse.redirect(loginUrl)
  }

  if (hasSession && isAuthPath) {
    const homeUrl = request.nextUrl.clone()
    homeUrl.pathname = "/"
    homeUrl.search = ""
    return NextResponse.redirect(homeUrl)
  }

  return NextResponse.next()
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\..*).*)"],
}
