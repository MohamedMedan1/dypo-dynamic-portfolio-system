import { Module } from '@nestjs/common';
import { ExperienceController } from './experience.controller';
import { ExperienceService } from './experience.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Experience } from './experience.entity';
import { UserModule } from '@/user/user.module';

@Module({
  imports:[UserModule,TypeOrmModule.forFeature([Experience])],
  controllers: [ExperienceController],
  providers: [ExperienceService]
})
export class ExperienceModule {}
