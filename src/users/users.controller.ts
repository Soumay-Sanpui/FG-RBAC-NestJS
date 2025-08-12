import { Controller, Get, Request, UseGuards, Param, Delete } from '@nestjs/common';
import { UsersService } from './users.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { CerbosGuard } from '../cerbos.guard';
import { CheckPermissions } from '../checkPermission.decorator';

@Controller('users')
export class UsersController {
  constructor(private readonly usersService: UsersService) {}

  @Get()
  getHello() {
    return "Hello World, This is user service";
  }

  @Get('/profile')
  @UseGuards(JwtAuthGuard)
  getProfile(@Request() req) {
    return this.usersService.getProfile(req);
  }

  // This one enforces Cerbos "read" permission from your resource_policy.yaml
  @Get('/profile/:username')
  @UseGuards(JwtAuthGuard, CerbosGuard)
  @CheckPermissions({ resource: 'user', action: 'read' })
  getProfileByUsername(@Param('username') username: string) {
    return this.usersService.getProfileByUsername(username);
  }

  @Delete('/profile/rm/:username')
  @UseGuards(JwtAuthGuard, CerbosGuard)
  @CheckPermissions({ resource: 'user', action: 'delete' })
  getProfileRemoveByUsername(@Param('username') username: string) {
    return this.usersService.removeProfileByUsername(username);
  }
}
