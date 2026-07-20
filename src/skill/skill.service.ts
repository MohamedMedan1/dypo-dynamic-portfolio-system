import {
  ForbiddenException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { Repository } from 'typeorm';
import { Skill } from './skill.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { CloudinaryService } from '@/cloudinary/cloudinary.service';
import { CreateSkillDto } from './dtos/create-skill.dto';
import { UpdateSkillDto } from './dtos/update-skill.dto';

@Injectable()
export class SkillService {
  constructor(
    @InjectRepository(Skill)
    private readonly skillRepository: Repository<Skill>,
    private readonly cloudninaryService: CloudinaryService,
  ) {}

  async getAllSkills(userName: string): Promise<Skill[]> {
    const skills: Skill[] = await this.skillRepository.find({
      where: {
        user: {
          name: userName,
        },
      },
    });

    return skills;
  }

  async createSkill(data:CreateSkillDto, userId: string, file?: Express.Multer.File) {
    let imageUrl: string | undefined;

    if (file) {
      const uploadResult = await this.cloudninaryService.uploadImage(
        'skills',
        file,
      );
      imageUrl = uploadResult.secure_url;
    }

    const skill = this.skillRepository.create({
      ...data,
      image: imageUrl,
      user: { id: userId },
    });

    return this.skillRepository.save(skill);
  }

  async updateSkill(
    id: string,
    userId: string,
    data: UpdateSkillDto,
    file?: Express.Multer.File,
  ): Promise<Skill> {
    const skill = await this.skillRepository.findOne({
      where: { id },
      relations: {
        user: true,
      },
    });

    if (!skill) {
      throw new NotFoundException('There is no skill with that Id !');
    }

    if (skill.user.id !== userId) {
      throw new ForbiddenException('This skill not yours !');
    }

    let imageUrl: string | undefined = skill.image;

    if (file) {
      if (imageUrl) {
        const publicUrl = this.cloudninaryService.extractPublicId(imageUrl);

        if (publicUrl) {
          try {
            await this.cloudninaryService.removeImage(publicUrl);
          } catch (error) {
            console.error('Failed to delete image from Cloudinary:', error);
          }
        }
      }

      const uploadResult = await this.cloudninaryService.uploadImage(
        'skills',
        file,
      );

      imageUrl = uploadResult.secure_url;
    }

    const skillData = {
      ...data,
      image: imageUrl,
    };

    Object.assign(skill, skillData);

    return await this.skillRepository.save(skill);
  }

  async deleteSkill(id: string, userId: string) {
    const skill = await this.skillRepository.findOne({
      where: { id },
      relations: {
        user: true,
      },
    });

    if (!skill) {
      throw new NotFoundException('There is no skill with that Id !');
    }

    if (skill.user.id !== userId) {
      throw new ForbiddenException('This skill not yours !');
    }

    if (skill.image) {
      const publicUrl = this.cloudninaryService.extractPublicId(skill.image);

      if (publicUrl) {
        try {
          await this.cloudninaryService.removeImage(publicUrl);
        } catch (error) {
          console.error('Failed to delete image from Cloudinary:', error);
        }
      }
    }

    await this.skillRepository.delete(id);

    return skill;
  }
}
