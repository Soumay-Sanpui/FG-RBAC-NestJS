import { Controller, Get, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Get()
  getHello() {
    return "Hello world, This is auth service";
  }

  @Post('/login')
  loginUser(@Body() body:{userId: string, role: string[]}) {
    return this.authService.login(body.userId, body.role);
  }
}
