import { Test, TestingModule } from '@nestjs/testing';
import { UsersService } from './users.service';
import { PrismaService } from '../prisma/prisma.service';

const mockPrismaService = {
    user: {
        findUnique: jest.fn(),
        create: jest.fn(),
        upsert: jest.fn(),
    },
};

global.fetch = jest.fn();

describe('UsersService', () => {
    let service: UsersService;
    let prisma: typeof mockPrismaService;

    beforeEach(async () => {
        const module: TestingModule = await Test.createTestingModule({
            providers: [
                UsersService,
                { provide: PrismaService, useValue: mockPrismaService },
            ],
        }).compile();

        service = module.get<UsersService>(UsersService);
        prisma = module.get(PrismaService);
        jest.clearAllMocks();
    });

    it('should return user from local DB if already exists (avoids N+1 / API limits)', async () => {
        const existingUser = { id: 2, email: 'janet.weaver@reqres.in' };
        prisma.user.findUnique.mockResolvedValue(existingUser as never);

        const result = await service.importUser(2);

        expect(prisma.user.findUnique).toHaveBeenCalledWith({ where: { id: 2 } });
        expect(global.fetch).not.toHaveBeenCalled();
        expect(result).toEqual(existingUser);
    });

    it('should gracefully handle external API failure utilizing the Upsert Fallback', async () => {
        prisma.user.findUnique.mockResolvedValue(null as never);
        const mockUserFallback = { id: 4, email: 'mockuser4@reqres.in' };
        prisma.user.upsert.mockResolvedValue(mockUserFallback as never);


        (global.fetch as jest.Mock).mockResolvedValue({
            ok: false,
            text: jest.fn().mockResolvedValue('<title>Just a moment...</title>'),
        });

        const result = await service.importUser(4);

        expect(global.fetch).toHaveBeenCalled();
        expect(prisma.user.upsert).toHaveBeenCalledWith(expect.objectContaining({
            where: { id: 4 },
            create: expect.objectContaining({ email: 'mockuser4@reqres.in' })
        }));
        expect(result).toEqual(mockUserFallback);
    });
});
