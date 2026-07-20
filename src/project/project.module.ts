import { Module } from '@nestjs/common';
import { ProjectController } from './project.controller';
import { ProjectService } from './project.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Project } from './project.entity';
import { CloudinaryService } from '@/cloudinary/cloudinary.service';
import { UserModule } from '@/user/user.module';

@Module({
  imports:[UserModule,TypeOrmModule.forFeature([Project])],
  controllers: [ProjectController],
  providers: [ProjectService,CloudinaryService]
})
export class ProjectModule {}
