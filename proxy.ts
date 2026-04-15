import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Routes that don't require authentication
const publicRoutes = ['/login', '/forgot-password', '/reset-password'];

// Role-based route access
const roleRoutes: Record<string, string[]> = {
  '/users': ['ADMIN'],
  '/audit': ['ADMIN'],
  '/fiscal-years': ['ADMIN'],
  '/centers/create': ['ADMIN'],
  '/centers/edit': ['ADMIN'],
  '/zones/create': ['ADMIN'],
  '/zones/edit': ['ADMIN'],
};

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Allow public routes
  if (publicRoutes.some((route) => pathname.startsWith(route))) {
    return NextResponse.next();
  }

  // Check for auth token in cookies
  const token = request.cookies.get('taxmap-auth')?.value;

  // If no token and accessing protected route, redirect to login
  if (!token && !publicRoutes.some((route) => pathname.startsWith(route))) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('redirect', pathname);
    return NextResponse.redirect(loginUrl);
  }

  // Note: Full RBAC validation should be done on the client side
  // since we can't decode the JWT in edge middleware without a library
  // The client-side auth store handles role-based access control

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - api (API routes)
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     */
    '/((?!api|_next/static|_next/image|favicon.ico|public).*)',
    // '/((?!api|_next/static|_next/image|favicon.ico|icon.svg|images|assets).*)',
    // '/((?!api|_next|.*\\..*).*)',
  ],
};
