import { Injectable, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Profile } from './profile.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { UpdateProfileDto } from './dtos/update-profile.dto';
import { CloudinaryService } from '@/cloudinary/cloudinary.service';

@Injectable()
export class ProfileService {
  constructor(
    @InjectRepository(Profile)
    private readonly profileRepository: Repository<Profile>,
    private readonly cloudinaryService: CloudinaryService,
  ) {}

  async createProfile(bio: string): Promise<Profile> {
    const profile = this.profileRepository.create({ bio });

    await this.profileRepository.save(profile);

    return profile;
  }

  async updateProfile(
    profileId: string,
    data: UpdateProfileDto,
    file?: Express.Multer.File,
  ) {
    const profile = await this.profileRepository.findOneBy({ id: profileId });

    if (!profile) {
      throw new NotFoundException('There is no profile with that Id !');
    }

    if (file) {
      if (profile.image) {
        const oldPublicId = this.cloudinaryService.extractPublicId(
          profile.image,
        );

        // Remove old photo from cloudinary
        if (oldPublicId) {
          await this.cloudinaryService.removeImage(oldPublicId);
        }
      }

      const uploadResult = await this.cloudinaryService.uploadImage(
        'user_profiles',
        file,
      );
      data.image = uploadResult.secure_url;
    }

    Object.assign(profile, data);

    return await this.profileRepository.save(profile);
  }
}
