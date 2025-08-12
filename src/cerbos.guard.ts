import {
    CanActivate,
    ExecutionContext,
    Injectable,
    UnauthorizedException,
    ForbiddenException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { HTTP } from '@cerbos/http';
import { CHECK_PERMISSIONS_KEY, PermissionMetadata } from './checkPermission.decorator';

@Injectable()
export class CerbosGuard implements CanActivate {
    private cerbos: HTTP;

    constructor(private reflector: Reflector) {this.cerbos = new HTTP('http://localhost:3592');}

    async canActivate(context: ExecutionContext): Promise<boolean> {
        const permission = this.reflector.get<PermissionMetadata>(
            CHECK_PERMISSIONS_KEY,
            context.getHandler(),
        );

        if (!permission) {
            return true;
        }

        const request = context.switchToHttp().getRequest();

        if (!request.user) {
            throw new UnauthorizedException('User not authenticated');
        }

        const principal = {
            id: request.user.sub,
            roles: request.user.role,
        };

        const resourceAttributes = permission.attributes || {};
        if (request.params?.id) {
            resourceAttributes.id = request.params.id;
        }

        const allowed = await this.cerbos.isAllowed({
            principal,
            resource: {
                kind: permission.resource,
                id: resourceAttributes.id?.toString() || 'unknown',
                attr: resourceAttributes,
            },
            action: permission.action,
        });

        if (!allowed) {
            throw new ForbiddenException('Access denied by policy');
        }

        return true;
    }
}
