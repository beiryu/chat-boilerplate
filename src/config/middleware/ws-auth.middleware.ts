import { JwtUtil } from '../util/jwt.util';

export function wsAuthMiddleware(socket: any, next: (err?: any) => void) {
  try {
    const token = JwtUtil.getTokenFromHandshake(socket.handshake);
    if (!token) {
      return next(new Error('Missing auth token'));
    }
    JwtUtil.verifyToken(token);
    return next();
  } catch (error) {
    socket.emit('error', error);
    return next(error);
  }
}
