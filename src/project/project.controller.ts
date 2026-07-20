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
import { ProjectService } from './project.service';
import { GetUserInterceptor } from '@/interceptors/GetUserInterceptor.interceptor';
import { FileInterceptor } from '@nestjs/platform-express';
import { AuthGuard } from '@/guards/auth.guard';
import { CurrentUser } from '@/decorators/CurrentUser.decorator';
import { User } from '@/user/user.entity';
import { CreateProjectDto } from './dtos/create-project.dto';
import { UpdateProjectDto } from './dtos/update-project.dto';

@Controller('project')
export class ProjectController {
  constructor(private readonly projectService: ProjectService) { }

  @Get(':userName')
  getAllProjects(@Param('userName') userName: string) {
    return this.projectService.getAllProjects(userName);
  }

  @Post()
  @UseGuards(AuthGuard)
  @UseInterceptors(GetUserInterceptor, FileInterceptor('image'))
  createProject(
    @Body() data: CreateProjectDto,
    @CurrentUser() user: User,
    @UploadedFile() file: Express.Multer.File,
  ) {
    return this.projectService.createProject(data, user.id, file);
  }

  @Patch(':id')
  @UseGuards(AuthGuard)
  @UseInterceptors(GetUserInterceptor, FileInterceptor('image'))
  updateProject(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() data: UpdateProjectDto,
    @CurrentUser() user: User,
    @UploadedFile() file: Express.Multer.File,
  ) {
    return this.projectService.updateProject(id, user.id, data, file);
  }

  @Delete(':id')
  @UseGuards(AuthGuard)
  @UseInterceptors(GetUserInterceptor)
  deleteProject(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: User,
  ) {
    return this.projectService.deleteProject(id, user.id);
  }
}
