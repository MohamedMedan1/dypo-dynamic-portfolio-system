import {
  Body,
  ClassSerializerInterceptor,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  UploadedFile,
  UseGuards,
  UseInterceptors,
} from '@nestjs/common';
import { UserService } from './user.service';
import { CurrentUser } from '@/decorators/CurrentUser.decorator';
import { GetUserInterceptor } from '@/interceptors/GetUserInterceptor.interceptor';
import { AuthGuard } from '@/guards/auth.guard';
import { User } from './user.entity';
import { ProfileService } from '@/profile/profile.service';
import { UpdateProfileDto } from '@/profile/dtos/update-profile.dto';
import { FileInterceptor } from '@nestjs/platform-express';
import type {} from 'multer';

@Controller('user')
@UseInterceptors(ClassSerializerInterceptor)
export class UserController {
  constructor(
    private readonly userService: UserService,
    private readonly profileService: ProfileService,
  ) {}

  @Get('/:id')
  async getUser(@Param('id', ParseUUIDPipe) id: string) {
    return this.userService.findOne(id);
  }

  @Patch('/profile')
  @UseGuards(AuthGuard)
  @UseInterceptors(GetUserInterceptor, FileInterceptor('image'))
  async updateProfile(
    @UploadedFile() file: Express.Multer.File,
    @Body() data: UpdateProfileDto,
    @CurrentUser() user: User,
  ) {
    return this.profileService.updateProfile(user.profile.id, data,file);
  }
}
