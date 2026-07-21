import {
  BadRequestException,
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { IsNull, Not, Repository } from 'typeorm';
import { Experience } from './experience.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { UpdateExperienceDto } from './dtos/update-experience.dto';
import { CreateExperienceDto } from './dtos/create-experience.dto';

@Injectable()
export class ExperienceService {
  constructor(
    @InjectRepository(Experience)
    private readonly experienceRepository: Repository<Experience>,
  ) {}

  async getAllTrashExperience(userId: string): Promise<Experience[]> {
    const experiences = await this.experienceRepository.find({
      where: {
        user: {
          id: userId,
        },
        deleted_at: Not(IsNull()),
      },
      withDeleted: true,
    });

    return experiences;
  }

  async getAllExperience(userName: string): Promise<Experience[]> {
    const experiences = await this.experienceRepository.find({
      where: {
        user: {
          name: userName,
        },
      },
      order: {
        start_date: 'DESC',
      },
    });

    return experiences;
  }

  async createExperience(
    data: CreateExperienceDto,
    userId: string,
  ): Promise<Experience> {
    if (data.is_current) {
      data.end_date = null!;
    } else if (!data.is_current && !data.end_date) {
      throw new BadRequestException(
        'An end date is required if the experience is not ongoing.',
      );
    }

    const experience = this.experienceRepository.create({
      ...data,
      user: {
        id: userId,
      },
    });

    return await this.experienceRepository.save(experience);
  }

  async updateExperience(
    id: string,
    userId: string,
    data: UpdateExperienceDto,
  ) {
    const experience = await this.experienceRepository.findOne({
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

    if (!experience) {
      throw new NotFoundException('There is no experience with that Id!');
    }

    if (experience.user.id !== userId) {
      throw new ForbiddenException('This experience not yours');
    }

    Object.assign(experience, data);

    if (experience.is_current) {
      experience.end_date = null!;
    } else if (!experience.end_date) {
      throw new BadRequestException(
        'An end date is required if the experience is not current.',
      );
    }

    return await this.experienceRepository.save(experience);
  }

  async restoreExperience(id: string, userId: string) {
    const experience = await this.experienceRepository.findOne({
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

    if (!experience) {
      throw new NotFoundException('There is no experience with that Id!');
    }

    if (experience.user.id !== userId) {
      throw new ForbiddenException('This experience not yours');
    }

    experience.deleted_at = null!;
    return await this.experienceRepository.save(experience);
  }

  async deleteExperience(id: string, userId: string) {
    const experience = await this.experienceRepository.findOne({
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

    if (!experience) {
      throw new NotFoundException('There is no experience with that Id!');
    }

    if (experience.user.id !== userId) {
      throw new ForbiddenException('This experience not yours');
    }

    return await this.experienceRepository.softRemove(experience);
  }

  async deleteExperiencePermanent(id: string, userId: string) {
    const experience = await this.experienceRepository.findOne({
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

    if (!experience) {
      throw new NotFoundException('There is no experience with that Id!');
    }

    if (experience.user.id !== userId) {
      throw new ForbiddenException('This experience not yours');
    }

    await this.experienceRepository.remove(experience);

    return { message: 'Experience deleted successfully' };
  }
}
