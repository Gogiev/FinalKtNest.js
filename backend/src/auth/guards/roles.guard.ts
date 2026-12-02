import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { UserRole } from '../../users/entities/user.entity';
import { ROLES_KEY } from '../decorators/roles.decorator';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    // Получаем роли, которые мы указали в контроллере через @Roles()
    const requiredRoles = this.reflector.getAllAndOverride<UserRole[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    
    // Если роли не указаны, пускаем всех (например, для авторизованных)
    if (!requiredRoles) {
      return true;
    }
    
    // Получаем пользователя из токена (его туда кладет JwtStrategy)
    const { user } = context.switchToHttp().getRequest();
    
    // Проверяем, совпадает ли роль пользователя с требуемой
    return requiredRoles.includes(user.role);
  }
}