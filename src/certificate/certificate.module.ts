import { Module } from '@nestjs/common';
import { CertificateController } from './certificate.controller';
import { CertificateService } from './certificate.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Certificate } from './certificate.entity';
import { UserModule } from '@/user/user.module';
import { CloudinaryService } from '@/cloudinary/cloudinary.service';

@Module({
  imports:[UserModule,TypeOrmModule.forFeature([Certificate])],
  controllers: [CertificateController],
  providers: [CertificateService,CloudinaryService]
})
export class CertificateModule {}
