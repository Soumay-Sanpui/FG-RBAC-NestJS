import {Injectable, ExecutionContext, CanActivate, UnauthorizedException} from '@nestjs/common';
import {AuthService} from "./auth.service";

@Injectable()
export class JwtAuthGuard implements CanActivate {
    constructor(private authService: AuthService) {}

    private extractToken(authHeader: Record<string, any>): string | null {
        const [type, token] = authHeader.split(' ');
        if (type !== 'Bearer' || !token ) {
            throw new UnauthorizedException("Invalid Token Format.");
        }
        return token;
    }

    canActivate(context: ExecutionContext): boolean {
        const request = context.switchToHttp().getRequest();
        const authHeader = request.headers.authorization;

        if(!authHeader) {
            throw new UnauthorizedException("No Authorization Header.");
        }

        const bearer_token = this.extractToken(authHeader);
        const payload = bearer_token && this.authService.verifyToken(bearer_token);

        if(!payload) {
            throw new UnauthorizedException("Invalid or Expired Token")
        }

        request.user = payload;
        return true;
    }

}