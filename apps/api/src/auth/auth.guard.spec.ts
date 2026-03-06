import { AuthGuard } from './auth.guard';
import { ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';

describe('AuthGuard', () => {
    let guard: AuthGuard;
    let jwtService: jest.Mocked<JwtService>;

    beforeEach(() => {
        jwtService = {
            verify: jest.fn(),
        } as unknown as jest.Mocked<JwtService>;
        guard = new AuthGuard(jwtService);
    });

    it('should throw UnauthorizedException if no token is present', () => {
        const mockContext = {
            switchToHttp: () => ({
                getRequest: () => ({ cookies: {} }),
            }),
        } as ExecutionContext;

        expect(() => guard.canActivate(mockContext)).toThrow(UnauthorizedException);
        expect(() => guard.canActivate(mockContext)).toThrowError('No hay sesión activa');
    });

    it('should throw UnauthorizedException if token verification fails', () => {
        const mockContext = {
            switchToHttp: () => ({
                getRequest: () => ({ cookies: { access_token: 'invalid' } }),
            }),
        } as ExecutionContext;

        jwtService.verify.mockImplementation(() => {
            throw new Error();
        });

        expect(() => guard.canActivate(mockContext)).toThrow(UnauthorizedException);
        expect(() => guard.canActivate(mockContext)).toThrowError('Sesión inválida o expirada');
    });

    it('should return true and attach payload to request if token is valid', () => {
        const req: any = { cookies: { access_token: 'valid' } };
        const mockContext = {
            switchToHttp: () => ({
                getRequest: () => req,
            }),
        } as ExecutionContext;

        const mockPayload = { id: 1, email: 'test@reqres.in' };
        jwtService.verify.mockReturnValue(mockPayload);

        const result = guard.canActivate(mockContext);

        expect(result).toBe(true);
        expect(req.user).toEqual(mockPayload);
    });
});
