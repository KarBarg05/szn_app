import {
  Controller,
  Get,
  Post,
  UseGuards,
} from '@nestjs/common';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { RolesGuard } from '../auth/roles.guard';
import { Roles } from '../auth/roles.decorator';

@Controller('tournaments')
export class TournamentsController {

  // Anyone logged in can see tournaments
  @UseGuards(JwtAuthGuard)
  @Get()
  findAll() {
    return 'list of tournaments';
  }

  // Only Manager+
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('MANAGER', 'DEVELOPER', 'BOSS')
  @Post()
  createTournament() {
    return 'tournament created';
  }
}