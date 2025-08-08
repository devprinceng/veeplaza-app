import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { verifyToken } from '@/lib/auth'

export function middleware(request: NextRequest) {
    const token = request.cookies.get('auth-token')?.value

    // Protected routes
    const protectedRoutes = ['/admin', '/vendor', '/checkout', '/orders']
    const vendorRoutes = ['/vendor']
    const adminRoutes = ['/admin']

    const isProtectedRoute = protectedRoutes.some(route =>
        request.nextUrl.pathname.startsWith(route)
    )

    if (isProtectedRoute) {
        if (!token) {
            return NextResponse.redirect(new URL('/auth/login', request.url))
        }

        try {
            const user = verifyToken(token)

            // Check vendor routes
            if (vendorRoutes.some(route => request.nextUrl.pathname.startsWith(route))) {
                if (user.role !== 'vendor') {
                    return NextResponse.redirect(new URL('/auth/login', request.url))
                }
            }

            // Check admin routes
            if (adminRoutes.some(route => request.nextUrl.pathname.startsWith(route))) {
                if (user.role !== 'admin') {
                    return NextResponse.redirect(new URL('/', request.url))
                }
            }

        } catch (error) {
            return NextResponse.redirect(new URL('/auth/login', request.url))
        }
    }

    return NextResponse.next()
}

export const config = {
    matcher: ['/admin/:path*', '/vendor/:path*', '/checkout', '/orders/:path*']
}
