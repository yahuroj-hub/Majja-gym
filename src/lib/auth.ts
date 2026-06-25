import jwt, { JwtPayload } from 'jsonwebtoken';
import { NextRequest } from 'next/server';

export interface TokenPayload extends JwtPayload {
  userId: string;
  email: string;
  role: string;
}

function getSecret(): string {
  const secret = process.env.JWT_SECRET;
  if (!secret) {
    throw new Error('Please define the JWT_SECRET environment variable in .env.local');
  }
  return secret;
}

/**
 * Sign a JWT with a 7-day expiry.
 */
export function signToken(payload: {
  userId: string;
  email: string;
  role: string;
}): string {
  return jwt.sign(payload, getSecret(), { expiresIn: '7d' });
}

/**
 * Verify a JWT and return the decoded payload.
 * Throws if the token is invalid or expired.
 */
export function verifyToken(token: string): TokenPayload {
  return jwt.verify(token, getSecret()) as TokenPayload;
}

/**
 * Extract the auth token from request cookies.
 */
export function getTokenFromCookies(request: NextRequest): string | null {
  const tokenCookie = request.cookies.get('token');
  return tokenCookie?.value ?? null;
}

/**
 * Check whether the incoming request belongs to an admin user.
 */
export function isAdmin(request: NextRequest): TokenPayload | null {
  try {
    const token = getTokenFromCookies(request);
    if (!token) return null;

    const decoded = verifyToken(token);
    if (decoded.role !== 'admin') return null;

    return decoded;
  } catch {
    return null;
  }
}
