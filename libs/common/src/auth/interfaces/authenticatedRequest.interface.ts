import type { Request } from 'express';

import type { AccessTokenClaims } from './accessTokenClaims.interface';

export interface AuthenticatedRequest extends Request {
  user?: AccessTokenClaims;
}
