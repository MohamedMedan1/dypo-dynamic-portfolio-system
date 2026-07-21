import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { ExperienceService } from './experience.service';
import { AuthGuard } from '@/guards/auth.guard';
import { GetUserInterceptor } from '@/interceptors/GetUserInterceptor.interceptor';
import { CurrentUser } from '@/decorators/CurrentUser.decorator';
import { User } from '@/user/user.entity';
import { CreateExperienceDto } from './dtos/create-experience.dto';
import { UpdateExperienceDto } from './dtos/update-experience.dto';

@Controller('experience')
export class ExperienceController {
  constructor(private readonly experienceService: ExperienceService) {}

  @Get('trash')
  @UseGuards(AuthGuard)
  @UseInterceptors(GetUserInterceptor)
  getAllTrashExperience(@CurrentUser() user: User) {
    return this.experienceService.getAllTrashExperience(user.id);
  }

  @Get(':userName')
  getAllExperience(@Param('userName') userName: string) {
    return this.experienceService.getAllExperience(userName);
  }

  @Post()
  @UseGuards(AuthGuard)
  @UseInterceptors(GetUserInterceptor)
  createExperience(
    @Body() data: CreateExperienceDto,
    @CurrentUser() user: User,
  ) {
    return this.experienceService.createExperience(data, user.id);
  }

  @Patch(':id')
  @UseGuards(AuthGuard)
  @UseInterceptors(GetUserInterceptor)
  updateExperience(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() data: UpdateExperienceDto,
    @CurrentUser() user: User,
  ) {
    return this.experienceService.updateExperience(id, user.id, data);
  }

  @Patch(':id/restore')
  @UseGuards(AuthGuard)
  @UseInterceptors(GetUserInterceptor)
  restoreExperience(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: User,
  ) {
    return this.experienceService.restoreExperience(id, user.id);
  }

  @Delete(':id')
  @UseGuards(AuthGuard)
  @UseInterceptors(GetUserInterceptor)
  deleteExperience(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: User,
  ) {
    return this.experienceService.deleteExperience(id, user.id);
  }

  @Delete(':id/permanent')
  @UseGuards(AuthGuard)
  @UseInterceptors(GetUserInterceptor)
  deleteExperiencePermanent(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: User,
  ) {
    return this.experienceService.deleteExperiencePermanent(id, user.id);
  }
}
