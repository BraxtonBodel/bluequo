import { Injectable, NotFoundException, Logger } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class UsersService {
    private readonly logger = new Logger(UsersService.name);

    constructor(private readonly prisma: PrismaService) { }

    async importUser(id: number) {

        const existingUser = await this.prisma.user.findUnique({ where: { id } });
        if (existingUser) {
            this.logger.log(`Usuario ${id} retornado de DB local.`);
            return existingUser;
        }


        try {
            const response = await fetch(`${process.env.REQRES_BASE_URL}/users/${id}`);
            const text = await response.text();


            if (!response.ok || text.includes('<title>Just a moment...</title>')) {
                this.logger.warn(`ReqRes bloqueado o falló para user ${id}. Usando Fallback.`);
                return this.generateMockAndSave(id);
            }

            const { data } = JSON.parse(text);


            return this.prisma.user.create({
                data: {
                    id: data.id,
                    email: data.email,
                    firstName: data.first_name,
                    lastName: data.last_name,
                    avatar: data.avatar,
                },
            });
        } catch (error) {
            this.logger.error(`Error contactando ReqRes para user ${id}`, error);
            return this.generateMockAndSave(id);
        }
    }


    private async generateMockAndSave(id: number) {
        return this.prisma.user.upsert({
            where: { id },
            update: {},
            create: {
                id,
                email: `mockuser${id}@reqres.in`,
                firstName: `MockName${id}`,
                lastName: `MockLastName`,
                avatar: `https://reqres.in/img/faces/${id}-image.jpg`
            },
        });
    }
}
