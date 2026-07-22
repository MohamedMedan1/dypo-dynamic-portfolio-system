import { Module } from '@nestjs/common';
import { UserModule } from './user/user.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';
import { ProfileModule } from './profile/profile.module';
import { CloudinaryModule } from './cloudinary/cloudinary.module';
import { SkillModule } from './skill/skill.module';
import { ProjectModule } from './project/project.module';
import { ContactModule } from './contact/contact.module';
import { CertificateModule } from './certificate/certificate.module';

@Module({
  imports: [
    UserModule,
    ConfigModule.forRoot({isGlobal:true}),
    TypeOrmModule.forRoot({
      type: 'postgres',
      url: process.env.DATABASE_URL,
      synchronize: true,
      autoLoadEntities:true,
      ssl: {
        rejectUnauthorized: false,
      },
    }),
    AuthModule,
    ProfileModule,
    CloudinaryModule,
    SkillModule,
    ProjectModule,
    ContactModule,
    CertificateModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
