import {
  Controller,
  Get,
  Patch,
  Param,
  Req,
  UseGuards,
  ForbiddenException,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('users')
export class UsersController {

  @UseGuards(JwtAuthGuard)
  @Get(':id')
  getProfile(@Param('id') id: string) {
    return `profile ${id}`;
  }

  @UseGuards(JwtAuthGuard)
  @Patch(':id')
  updateProfile(
    @Param('id') id: string,
    @Req() req
  ) {
    const user = req.user;

    if (user.id !== Number(id) && user.role !== 'BOSS') {
      throw new ForbiddenException();
    }

    return 'profile updated';
  }
}