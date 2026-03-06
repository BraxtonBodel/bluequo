import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';

@Injectable()
export class PostsService {
    constructor(private readonly prisma: PrismaService) { }

    async create(dto: CreatePostDto) {

        const userExists = await this.prisma.user.findUnique({
            where: { id: dto.authorUserId },
        });

        if (!userExists) {
            throw new NotFoundException(`El usuario con ID ${dto.authorUserId} no existe. Impórtalo primero.`);
        }


        return this.prisma.post.create({
            data: dto,
        });
    }

    async findAll() {


        return this.prisma.post.findMany({
            include: {
                author: {
                    select: { firstName: true, email: true },
                },
            },
            orderBy: { createdAt: 'desc' },
        });
    }

    async findOne(id: number) {
        const post = await this.prisma.post.findUnique({
            where: { id },
            include: { author: true },
        });

        if (!post) throw new NotFoundException(`Post con ID ${id} no encontrado`);
        return post;
    }

    async update(id: number, dto: UpdatePostDto) {

        await this.findOne(id);

        return this.prisma.post.update({
            where: { id },
            data: dto,
        });
    }

    async remove(id: number) {

        await this.findOne(id);

        return this.prisma.post.delete({
            where: { id },
        });
    }
}
