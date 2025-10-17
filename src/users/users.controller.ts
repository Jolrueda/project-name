import { Controller, Get, Post, Delete, Put } from '@nestjs/common';

interface User {
    id: number;
    name: string;
    email: string;
}


@Controller('users')
export class UsersController {
    private users: User[] = [
        {
            id: 1,
            name: 'John Doe',
            email: 'john.doe@example.com',
        },
        {
            id: 2,
            name: 'Jane Smith',
            email: 'jane.smith@example.com',
        },
    ];  

    @Get()
    getUsers(): User[] {
        return this.users;
    }
    @Get(':id')
    getUserById(id: number): User | undefined {
        return this.users.find(user => user.id === id);
    }

    @Post()
    createUser(user: User): User {
        this.users.push(user);
        return user;
    }

    @Delete(':id')
    deleteUser(id: number): void {
        this.users = this.users.filter(user => user.id !== id);
    }

}

