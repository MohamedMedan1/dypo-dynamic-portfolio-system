import { Module } from '@nestjs/common';
import { SkillController } from './skill.controller';
import { SkillService } from './skill.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Skill } from './skill.entity';
import { UserModule } from '@/user/user.module';
import { CloudinaryService } from '@/cloudinary/cloudinary.service';

@Module({
  imports:[UserModule,TypeOrmModule.forFeature([Skill])],
  controllers: [SkillController], 
  providers: [SkillService,CloudinaryService]
})
export class SkillModule {}
