import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { verifyJwtToken } from './utils/jwt.util';
import { PAGES } from './config/pages-url.config';

const PROTECTED_PATHS = [PAGES.DASHBOARD, PAGES.PROFILE, PAGES.PRODUCTS, PAGES.CREATE_PRODUCT];

export async function middleware(request: NextRequest) {
    const currentPath = request.nextUrl.pathname;
    const isProtectedRoute = PROTECTED_PATHS.includes(currentPath);
    const token = request.cookies.get('accessToken')?.value;
    const isValid = token && await verifyJwtToken(token);

    if (!isValid && isProtectedRoute) {
        return NextResponse.redirect(new URL(PAGES.PUBLIC, request.url));
    }

    if (isValid && !isProtectedRoute) {
        return NextResponse.redirect(new URL(PAGES.DASHBOARD, request.url));
    }


    return NextResponse.next();
}

export const config = {
    matcher: ['/((?!api|_next/static|_next/image).*)'],
};
