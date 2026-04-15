import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Routes that don't require authentication
const publicRoutes = ['/login', '/forgot-password', '/reset-password'];

// Static assets and files to ignore
const ignorePaths = [
  '/_next',
  '/api',
  '/favicon.ico',
  '/icon',
  '/images',
  '/assets',
  '/public',
];

// File extensions to ignore
const ignoreExtensions = [
  '.svg',
  '.png',
  '.jpg',
  '.jpeg',
  '.gif',
  '.webp',
  '.ico',
  '.css',
  '.js',
  '.map',
  '.woff',
  '.woff2',
  '.ttf',
  '.eot',
];

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Skip static assets and ignored paths
  if (ignorePaths.some((path) => pathname.startsWith(path))) {
    return NextResponse.next();
  }

  // Skip files with ignored extensions
  if (ignoreExtensions.some((ext) => pathname.endsWith(ext))) {
    return NextResponse.next();
  }

  // Check if this is a public route
  const isPublicRoute = publicRoutes.some((route) => pathname === route || pathname.startsWith(route + '/'));

  // Check for auth token in cookies
  const token = request.cookies.get('access_token')?.value;
  const isAuthenticated = !!token;

  // Case 1: Authenticated user trying to access login page -> redirect to dashboard
  if (isAuthenticated && pathname === '/login') {
    const redirectUrl = new URL('/dashboard', request.url);
    return NextResponse.redirect(redirectUrl);
  }

  // Case 2: Unauthenticated user trying to access protected route -> redirect to login
  if (!isAuthenticated && !isPublicRoute) {
    const loginUrl = new URL('/login', request.url);
    // Only add redirect param if not already going to dashboard
    if (pathname !== '/dashboard' && pathname !== '/') {
      loginUrl.searchParams.set('redirect', pathname);
    }
    return NextResponse.redirect(loginUrl);
  }

  // Case 3: Root path redirect
  if (pathname === '/') {
    if (isAuthenticated) {
      return NextResponse.redirect(new URL('/dashboard', request.url));
    } else {
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico, icon.svg (favicon files)
     * - public folder assets
     * - API routes
     */
    '/((?!_next/static|_next/image|favicon\\.ico|icon\\.svg|images|assets|api).*)',
  ],
};
