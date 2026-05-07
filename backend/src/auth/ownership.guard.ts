import {
    CanActivate,
    ExecutionContext,
    Injectable,
    ForbiddenException,
  } from '@nestjs/common';
  import { Reflector } from '@nestjs/core';
  
  @Injectable()
  export class OwnershipGuard implements CanActivate {
    constructor(private reflector: Reflector) {}
  
    canActivate(context: ExecutionContext): boolean {
      const paramKey = this.reflector.get<string>(
        'isOwner',
        context.getHandler(),
      );
  
      // pas concerné → OK
      if (!paramKey) return true;
  
      const req = context.switchToHttp().getRequest();
      const user = req.user;
  
      // admin bypass global
      if (user.role === 'admin') return true;
  
      const resourceId = req.params[paramKey];
  
      if (!resourceId) return false;
  
      if (Number(resourceId) !== user.userId) {
        throw new ForbiddenException('Not owner of this resource');
      }
  
      return true;
    }
}