import { Injectable, UnauthorizedException, Logger } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { LoginDto } from "./dto/login.dto";

@Injectable()
export class AuthService {
    private readonly logger = new Logger(AuthService.name);

    constructor(private readonly jwtService: JwtService) { }

    async login(dto: LoginDto): Promise<{ accessToken: string }> {
        try {

            const response = await fetch(`${process.env.REQRES_BASE_URL}/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: dto.email, password: dto.password })
            });

            const text = await response.text();


            if (!response.ok || text.includes('<title>Just a moment...</title>')) {
                this.logger.warn(`ReqRes está bloqueando la petición con Cloudflare o falló. Usando Mock Fallback para el usuario: ${dto.email}`);
                return this.generateMockLogin(dto.email);
            }


            const data = JSON.parse(text);
            if (!data.token) {
                throw new UnauthorizedException('Credenciales no válidas');
            }

            return { accessToken: this.jwtService.sign({ email: dto.email }) };
        } catch (error) {

            this.logger.error('Error de red contactando a ReqRes', error);
            return this.generateMockLogin(dto.email);
        }
    }


    private generateMockLogin(email: string): { accessToken: string } {


        return { accessToken: this.jwtService.sign({ email }) };
    }
}