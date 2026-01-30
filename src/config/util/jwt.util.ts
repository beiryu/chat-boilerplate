import * as jwt from 'jsonwebtoken';

export class JwtUtil {
  static verifyToken(token: string): any {
    return jwt.verify(token, process.env.JWT_SECRET, {
      ignoreExpiration: false,
    });
  }

  static getTokenFromHandshake(handshake: any): string | null {
    const fromAuth = handshake?.auth?.token;
    if (fromAuth) return fromAuth;
    const authHeader = handshake?.headers?.authorization;
    if (authHeader?.startsWith('Bearer ')) return authHeader.split(' ')[1];
    return null;
  }
}
