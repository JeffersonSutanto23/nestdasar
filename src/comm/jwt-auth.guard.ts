import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { Request } from 'express';

interface AuthenticatedRequest extends Request {
  user?: unknown;
}

@Injectable()
export class JwtAuthGuard implements CanActivate {
  constructor(private jwt: JwtService) {}

  canActivate(context: ExecutionContext): boolean {
    const req = context.switchToHttp().getRequest<AuthenticatedRequest>();
    const header = req.headers.authorization;

    if (!header) throw new UnauthorizedException('Missing token');

    const token = header.replace('Bearer ', '');

    try {
      const decoded: unknown = this.jwt.verify(token);
      req.user = decoded; // simpan user di request
      return true;
    } catch {
      throw new UnauthorizedException('Invalid token');
    }
  }
}
