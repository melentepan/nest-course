import { createParamDecorator, ExecutionContext } from '@nestjs/common';

import type { AccessTokenClaims, AuthenticatedRequest } from '@app/common';

export const CurrentUser = createParamDecorator(
  (data: keyof AccessTokenClaims | undefined, ctx: ExecutionContext) => {
    const request = ctx.switchToHttp().getRequest<AuthenticatedRequest>();
    const user = request.user;

    return data ? user?.[data] : user;
  },
);
