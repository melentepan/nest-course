import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';

import { AccessTokenService } from '../accessToken.service';
import { InvalidAccessTokenError } from '../errors/invalidAccessToken.error';
import type { AuthenticatedRequest } from '../interfaces/authenticatedRequest.interface';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private readonly accessTokenService: AccessTokenService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<AuthenticatedRequest>();
    const match = /^Bearer (\S+)$/.exec(request.headers.authorization ?? '');

    if (!match) {
      throw new UnauthorizedException('Токен авторизации не предоставлен');
    }

    try {
      request.user = await this.accessTokenService.verify(match[1]);
    } catch (error: unknown) {
      if (error instanceof InvalidAccessTokenError) {
        throw new UnauthorizedException(
          'Недействительный или истекший access-токен',
        );
      }
      throw error;
    }

    return true;
  }
}
