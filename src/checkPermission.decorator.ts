import { SetMetadata } from '@nestjs/common';

export const CHECK_PERMISSIONS_KEY = 'check_permissions';

export interface PermissionMetadata {
    resource: string;
    action: string;
    attributes?: Record<string, any>;
}

export const CheckPermissions = (metadata: PermissionMetadata) =>
    SetMetadata(CHECK_PERMISSIONS_KEY, metadata);
