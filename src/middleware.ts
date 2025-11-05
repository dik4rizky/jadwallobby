// middleware.ts
import { NextRequest, NextResponse } from 'next/server'

// daftar route yang butuh session
const PROTECTED_ROUTES = [];

export default async function middleware(request: NextRequest) {
    // throw new Error
    try {
        return NextResponse.next()
    } catch (error) {
        return NextResponse.redirect(
            new URL('https://jti.polinema.ac.id')
        ); 
    }
}

// matcher jangan cuma '/', kalau mau proteksi root dan turunannya
export const config = {
    // matcher: ['/:path*'],
    matcher: [
        '/((?!_next/static|favicon.ico|).*)',
    ]
};
