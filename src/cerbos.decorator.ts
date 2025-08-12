import { SetMetadata } from '@nestjs/common';

export const CERBOS_METADATA_KEY = 'cerbos:check';

export const CerbosCheck = (resource: string, action: string) =>
  SetMetadata(CERBOS_METADATA_KEY, { resource, action });
