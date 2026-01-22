import {
  Controller,
  Get,
  Post,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

@Controller('posts')
export class PostsController {

  // Everyone logged in can see posts
  @UseGuards(JwtAuthGuard)
  @Get()
  getPosts() {
    return 'all posts';
  }

  // Manager+
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('MANAGER', 'DEVELOPER', 'BOSS')
  @Post()
  createPost() {
    return 'post created';
  }
}