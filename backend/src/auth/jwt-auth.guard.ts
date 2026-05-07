import {
    CanActivate,
    ExecutionContext,
    Injectable,
    UnauthorizedException,
  } from '@nestjs/common';
  import { Reflector } from '@nestjs/core';
  import { AuthService } from './auth.service';
  
  @Injectable()
  export class JwtAuthGuard implements CanActivate {
    constructor(
      private authService: AuthService,
      private reflector: Reflector,
    ) {}
  
    async canActivate(context: ExecutionContext): Promise<boolean> {
  
      // 1. routes publiques
      const isPublic = this.reflector.getAllAndOverride<boolean>(
        'isPublic',
        [
          context.getHandler(),
          context.getClass(),
        ],
      );
  
      if (isPublic) return true;
  
      // 2. Exclure les routes Swagger
        const req = context.switchToHttp().getRequest();
        const path: string = req.path ?? '';
        if (path.startsWith('/api/docs')) {
            return true;
        }

      // 2. récupérer token
      const authHeader = req.headers.authorization;
      console.log('JWT GUARD - headers:', req.headers.authorization);
      if (!authHeader)
        throw new UnauthorizedException('No token');
  
      const token = authHeader.split(' ')[1];
  
      try {
        const payload = await this.authService.verifyToken(token);
        console.log('JWT PAYLOAD:', payload);
        req.user = payload; // inject user dans req
        console.log('req.user injected:', req.user);
        return true;
      } catch {
        throw new UnauthorizedException('Invalid token');
      }
    }
  }