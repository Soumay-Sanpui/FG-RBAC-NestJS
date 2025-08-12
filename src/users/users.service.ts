import { Injectable, NotFoundException, BadRequestException, UnauthorizedException } from '@nestjs/common';

type User = {
  id: string;
  username: string;
  role: string[],
  password?: string
}

@Injectable()
export class UsersService {
  private users: User[] = [
    {id: 'USR1', username: 'soumay', role: ['ADMIN'], password: '123a'},
    {id: 'USR2', username: 'shivam', role: ['USER'], password: '123u'},
    {id: 'USR3', username: 'keshav', role: ['USER'], password: '123u'},
  ];

  getProfile(req): User {
    if(!req.user) {
      throw new UnauthorizedException("Unauthorized");
    }
     const foundUser = this.users.find(user => user.id === req.user.sub);
     if(!foundUser) {
       throw new NotFoundException("No Such User Found.");
     }
     const {password, ...result} = foundUser;
     return result;
  }

  getProfileByUsername(username): User {
    if(!username) {
      throw new BadRequestException("Username is required");
    }
    const foundUser = this.users.find(user => user.username === username);
    if(!foundUser) {
      throw new NotFoundException("No Such User Found.");
    }
    const {password, ...result} = foundUser;
    return result;
  }

  removeProfileByUsername(username) {
    if(!username) {
      throw new BadRequestException("Username is required");
    }
    const userToDelete = this.users.find(user => user.username === username);
    if(!userToDelete) {
      throw new NotFoundException("No Such User Found.");
    }
    this.users = this.users.filter(user => user.id !== userToDelete.id);
    return { message: "User deleted successfully" };
  }
}
