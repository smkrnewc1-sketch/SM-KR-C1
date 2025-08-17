// middleware.ts
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // If user visits the root path, redirect to marketing
  if (pathname === '/') {
    return NextResponse.redirect(new URL('/marketing', request.url))
  }

  // Continue with the request for all other paths
  return NextResponse.next()
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - marketing (to avoid redirect loops)
     */
    '/((?!api|_next/static|_next/image|favicon.ico|marketing).*)',
  ],
}
