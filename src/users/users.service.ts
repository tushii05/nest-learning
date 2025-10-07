import { Injectable } from '@nestjs/common';
import type { User } from './users.interface';

@Injectable()
export class UsersService {
    private users: User[] = [];
    private idCounter = 1;

    findAll(): User[] {
        return this.users;
    }

    create(user: Omit<User, 'id'>): User {
        const newUser: User = {
            id: this.idCounter++,
            ...user,
        };
        this.users.push(newUser);
        return newUser;
    }
}
