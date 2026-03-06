import { Body, Controller, Post, Res, HttpCode } from '@nestjs/common';
import type { Response } from 'express';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';

@Controller('auth')
export class AuthController {
    constructor(private readonly authService: AuthService) { }

    @Post('login')
    @HttpCode(200)
    async login(
        @Body() dto: LoginDto,
        @Res({ passthrough: true }) res: Response,
    ) {
        const { accessToken } = await this.authService.login(dto);


        res.cookie('access_token', accessToken, {
            httpOnly: true,   
            sameSite: 'lax', 
            maxAge: 1000 * 60 * 60 * 24,
        });

        return { message: 'Login exitoso' };
    }

    @Post('logout')
    @HttpCode(200)
    logout(@Res({ passthrough: true }) res: Response) {

        res.clearCookie('access_token');
        return { message: 'Logout exitoso' };
    }
}
