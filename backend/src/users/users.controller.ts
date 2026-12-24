import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { CurrentUser } from '../common/decorators/current-user.decorator';
import { User } from './entities/user.entity';
import { SearchUsersDto } from './dto/search-users.dto';
import { UsersService } from './users.service';

@Controller('users')
export class UsersController {
  constructor(private usersService: UsersService) {}

  @Get('search')
  @UseGuards(JwtAuthGuard)
  async search(@Query() { q }: SearchUsersDto, @CurrentUser() user: User) {
    const users = await this.usersService.search(q, user.id);
    return users.map(({ id, email, name, avatar, isGoogleUser, createdAt }) => ({
      id,
      email,
      name,
      avatar,
      isGoogleUser,
      createdAt,
    }));
  }

  @Get('profile')
  @UseGuards(JwtAuthGuard)
  getProfile(@CurrentUser() user: User) {
    return {
      id: user.id,
      email: user.email,
      name: user.name,
      avatar: user.avatar,
      isGoogleUser: user.isGoogleUser,
      createdAt: user.createdAt,
    };
  }
}
