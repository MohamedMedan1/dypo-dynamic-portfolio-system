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
import { CertificateService } from './certificate.service';
import { AuthGuard } from '@/guards/auth.guard';
import { GetUserInterceptor } from '@/interceptors/GetUserInterceptor.interceptor';
import { CurrentUser } from '@/decorators/CurrentUser.decorator';
import { User } from '@/user/user.entity';
import { FileInterceptor } from '@nestjs/platform-express';
import { UpdateCertificateDto } from './dtos/update-certificate.dto';
import { CreateCertificateDto } from './dtos/create-certificate.dto';

@Controller('certificate')
export class CertificateController {
  constructor(private readonly certificateService: CertificateService) {}

  @Get('trash')
  @UseGuards(AuthGuard)
  @UseInterceptors(GetUserInterceptor)
  getAllTrashCertificate(@CurrentUser() user: User) {
    return this.certificateService.getAllTrashCertificates(user.id);
  }

  @Get(':userName')
  getAllCertificate(@Param('userName') userName: string) {
    return this.certificateService.getAllCertificates(userName);
  }

  @Post('')
  @UseGuards(AuthGuard)
  @UseInterceptors(GetUserInterceptor, FileInterceptor('image'))
  createCertificate(
    @CurrentUser() user: User,
    @Body() data: CreateCertificateDto,
    @UploadedFile() file: Express.Multer.File,
  ) {
    return this.certificateService.createCertificate(user.id, data, file);
  }

  @Patch(':id/restore')
  @UseGuards(AuthGuard)
  @UseInterceptors(GetUserInterceptor)
  restoreCertificate(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: User,
  ) {
    return this.certificateService.restoreCertificate(id, user.id);
  }

  @Patch(':id')
  @UseGuards(AuthGuard)
  @UseInterceptors(GetUserInterceptor, FileInterceptor('image'))
  updateCertificate(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: User,
    @Body() data: UpdateCertificateDto,
    @UploadedFile() file?: Express.Multer.File,
  ) {
    return this.certificateService.updateCertificate(id, user.id, data, file);
  }

  @Delete(':id/permanent')
  @UseGuards(AuthGuard)
  @UseInterceptors(GetUserInterceptor)
  deleteCertificatePermanent(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: User,
  ) {
    return this.certificateService.deleteCertificatePermanent(id, user.id);
  }

  @Delete(':id')
  @UseGuards(AuthGuard)
  @UseInterceptors(GetUserInterceptor)
  deleteCertificate(
    @Param('id', ParseUUIDPipe) id: string,
    @CurrentUser() user: User,
  ) {
    return this.certificateService.deleteCertificate(id, user.id);
  }
}
