import { SignJWT, jwtVerify } from 'jose';
import { ReadonlyRequestCookies } from 'next/dist/server/web/spec-extension/adapters/request-cookies';

interface TokenPayload {
    email: string;
    id: string;
}

if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET is not set in environment variables');
}

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET);

export async function generateJwtToken(userId: string, email: string): Promise<string> {
    return await new SignJWT({ id: userId, email })
        .setProtectedHeader({ alg: 'HS256' })
        .setExpirationTime('8h')
        .sign(JWT_SECRET);
}

export async function verifyJwtToken(token: string): Promise<{ valid: boolean; payload?: TokenPayload; error?: string }> {
    try {
        const { payload } = await jwtVerify<TokenPayload>(token, JWT_SECRET);
        return { valid: true, payload };
    } catch (e: any) {
        console.error('JWT verification failed:', e);
        return { valid: false, error: e.message };
    }
}
