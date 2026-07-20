import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { SkillService } from './skill.service';
import { AuthGuard } from '@/guards/auth.guard';
import { GetUserInterceptor } from '@/interceptors/GetUserInterceptor.interceptor';
import { CurrentUser } from '@/decorators/CurrentUser.decorator';
import { User } from '@/user/user.entity';
import { FileInterceptor } from '@nestjs/platform-express';
import { CreateSkillDto } from './dtos/create-skill.dto';
import { UpdateSkillDto } from './dtos/update-skill.dto';

@Controller('skill')
export class SkillController {
  constructor(private readonly skillService: SkillService) {}

  @Get(':userName')
  async getAllSkills(@Param('userName') userName: string) {
    return await this.skillService.getAllSkills(userName);
  }

  @Post('')
  @UseGuards(AuthGuard)
  @UseInterceptors(GetUserInterceptor, FileInterceptor('image'))
  async createSkill(
    @Body() data: CreateSkillDto,
    @CurrentUser() user: User,
    @UploadedFile() file?: Express.Multer.File,
  ) {
    return await this.skillService.createSkill(data, user.id, file);
  }

  @Patch(':id')
  @UseGuards(AuthGuard)
  @UseInterceptors(GetUserInterceptor, FileInterceptor('image'))
  async updateSkill(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() data: UpdateSkillDto,
    @CurrentUser() user: User,
    @UploadedFile() file?: Express.Multer.File,
  ) {
    return await this.skillService.updateSkill(id, user.id, data, file);
  }

  @Delete(':id')
  @UseGuards(AuthGuard)
  @UseInterceptors(GetUserInterceptor)
  async deleteSkill(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: User,
  ) {
    return await this.skillService.deleteSkill(id, user.id);
  }
}
