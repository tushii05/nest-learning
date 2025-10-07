import { Controller, Get, Post, Body, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import type { User } from './users.interface';
import { CreateUserDto } from './dtos/create-user-dto';
import { AuthGuard } from 'src/common/guards/auth.guard';

@Controller('users')
export class UsersController {
  constructor(private usersService: UsersService) { }
  
  @UseGuards(AuthGuard)
  @Get()
  getUsers(): User[] {
    return this.usersService.findAll();
  }

  @Post()
  createUser(@Body() dto: CreateUserDto): User {
    return this.usersService.create(dto);
  }
}
