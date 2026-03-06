import {
    CanActivate,
    ExecutionContext,
    Injectable,
    UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import type { Request } from 'express';

@Injectable()
export class AuthGuard implements CanActivate {
    constructor(private readonly jwtService: JwtService) { }

    canActivate(context: ExecutionContext): boolean {
        const request = context.switchToHttp().getRequest<Request>();


        const token = request.cookies?.access_token;

        if (!token) {
            throw new UnauthorizedException('No hay sesión activa');
        }

        try {

            const payload = this.jwtService.verify(token, {
                secret: process.env.JWT_SECRET,
            });


            (request as any).user = payload;
            return true;
        } catch {
            throw new UnauthorizedException('Sesión inválida o expirada');
        }
    }
}
