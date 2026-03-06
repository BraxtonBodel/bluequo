import { Controller, Post, Param, ParseIntPipe, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { AuthGuard } from '../auth/auth.guard';

@Controller('users')
@UseGuards(AuthGuard)
export class UsersController {
    constructor(private readonly usersService: UsersService) { }

    @Post('import/:id')
    async importUser(@Param('id', ParseIntPipe) id: number) {


        return this.usersService.importUser(id);
    }
}
