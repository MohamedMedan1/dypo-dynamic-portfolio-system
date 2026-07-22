import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { IsNull, Not, Repository } from 'typeorm';
import { Certificate } from './certificate.entity';
import { CloudinaryService } from '@/cloudinary/cloudinary.service';
import { UpdateCertificateDto } from './dtos/update-certificate.dto';
import { CreateCertificateDto } from './dtos/create-certificate.dto';

@Injectable()
export class CertificateService {
  constructor(
    @InjectRepository(Certificate)
    private readonly certificateRepository: Repository<Certificate>,
    private readonly cloudinaryService: CloudinaryService,
  ) {}

  async getAllTrashCertificates(userId: string): Promise<Certificate[]> {
    const certificates = await this.certificateRepository.find({
      where: {
        user: {
          id: userId,
        },
        deleted_at: Not(IsNull()),
      },
      withDeleted: true,
    });

    return certificates;
  }

  async getAllCertificates(userName: string): Promise<Certificate[]> {
    const certificates = await this.certificateRepository.find({
      where: {
        user: {
          name: userName,
        },
      },
    });

    return certificates;
  }

  async createCertificate(
    userId: string,
    data: CreateCertificateDto,
    file: Express.Multer.File,
  ): Promise<Certificate> {
    let imageUrl: string | undefined;

    if (file) {
      const uploadResult = await this.cloudinaryService.uploadImage(
        'certificates',
        file,
      );

      imageUrl = uploadResult.secure_url;
    }

    const certificate = this.certificateRepository.create({
      ...data,
      image: imageUrl,
      user: {
        id: userId,
      },
    });

    return this.certificateRepository.save(certificate);
  }

  async updateCertificate(
    id: string,
    userId: string,
    data: UpdateCertificateDto,
    file?: Express.Multer.File,
  ): Promise<Certificate> {
    const certificate = await this.certificateRepository.findOne({
      where: { id },
      relations: {
        user: true,
      },
      select: {
        user: {
          id: true,
        },
      },
    });

    if (!certificate) {
      throw new NotFoundException('There is no certificate with that Id !');
    }

    if (certificate.user.id !== userId) {
      throw new ForbiddenException('This certificate not yours !');
    }

    let imageUrl: string | undefined = certificate?.image;

    if (file) {
      // Remove old image
      if (imageUrl) {
        const publicUrl = this.cloudinaryService.extractPublicId(imageUrl);

        if (publicUrl) {
          try {
            await this.cloudinaryService.removeImage(publicUrl);
          } catch (error) {
            console.error('Failed to delete image from Cloudinary:', error);
          }
        }
      }

      // Upload new image
      const uploadResult = await this.cloudinaryService.uploadImage(
        'certificates',
        file,
      );
      imageUrl = uploadResult.secure_url;
    }

    Object.assign(certificate, { ...data, image: imageUrl });

    return await this.certificateRepository.save(certificate);
  }

  async restoreCertificate(id: string, userId: string): Promise<Certificate> {
    const certificate = await this.certificateRepository.findOne({
      where: { id },
      relations: {
        user: true,
      },
      select: {
        user: {
          id: true,
        },
      },
      withDeleted: true,
    });

    if (!certificate) {
      throw new NotFoundException('There is no certificate with that Id !');
    }

    if (certificate.user.id !== userId) {
      throw new ForbiddenException('This certificate not yours !');
    }

    certificate.deleted_at = null!;

    return await this.certificateRepository.save(certificate);
  }

  async deleteCertificate(id: string, userId: string):Promise<Certificate> {
    const certificate = await this.certificateRepository.findOne({
      where: { id },
      relations: {
        user: true,
      },
      select: {
        user: {
          id: true,
        },
      },
    });

    if (!certificate) {
      throw new NotFoundException('There is no certificate with that Id !');
    }

    if (certificate.user.id !== userId) {
      throw new ForbiddenException('This certificate not yours !');
    }

    return await this.certificateRepository.softRemove(certificate);
  }

  async deleteCertificatePermanent(id: string, userId: string) {
    const certificate = await this.certificateRepository.findOne({
      where: { id },
      relations: {
        user: true,
      },
      select: {
        user: {
          id: true,
        },
      },
      withDeleted: true,
    });

    if (!certificate) {
      throw new NotFoundException('There is no certificate with that Id !');
    }

    if (certificate.user.id !== userId) {
      throw new ForbiddenException('This certificate not yours !');
    }

    if (certificate.image) {
      const publicUrl = this.cloudinaryService.extractPublicId(
        certificate.image,
      );

      if (publicUrl) {
        try {
          await this.cloudinaryService.removeImage(publicUrl);
        } catch (error) {
          console.error('Failed to delete image from Cloudinary:', error);
        }
      }
    }

    await this.certificateRepository.remove(certificate);

    return { message: 'Certificate deleted successfully' };
  }
}
