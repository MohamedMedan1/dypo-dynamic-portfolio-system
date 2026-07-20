import {
  ForbiddenException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Project } from './project.entity';
import { CloudinaryService } from '@/cloudinary/cloudinary.service';
import { CreateProjectDto } from './dtos/create-project.dto';
import { UpdateProjectDto } from './dtos/update-project.dto';
import { Skill } from '@/skill/skill.entity';

@Injectable()
export class ProjectService {
  constructor(
    @InjectRepository(Project)
    private readonly projectRepository: Repository<Project>,
    private readonly cloudinaryService: CloudinaryService,
  ) {}

  async getAllProjects(userName: string): Promise<Project[]> {
    const projects = await this.projectRepository.find({
      where: {
        user: {
          name: userName,
        },
      },
      relations: {
        skills: true,
      },
      select: {
        skills: {
          id: true,
          title: true,
        },
      },
    });

    return projects;
  }

  async createProject(
    data: CreateProjectDto,
    userId: string,
    file?: Express.Multer.File,
  ): Promise<Project> {
    let imageUrl: string | undefined;

    // Upload image to cloud
    if (file) {
      const uploadResult = await this.cloudinaryService.uploadImage(
        'projects',
        file,
      );

      imageUrl = uploadResult.secure_url;
    }

    const { skills, ...projectData } = data;

    let parsedSkills: string[] = [];

    if (skills) {
      if (typeof skills === 'string') {
        parsedSkills = JSON.parse(skills);
      } else {
        parsedSkills = skills;
      }
    }

    // Make sure skills have no duplicates
    const uniqueSkillIds = Array.from(new Set(parsedSkills));

    const project = this.projectRepository.create({
      ...projectData,
      image: imageUrl,
      user: { id: userId },
      skills: parsedSkills ? uniqueSkillIds.map((id: string) => ({ id })) : [],
    });

    return await this.projectRepository.save(project);
  }

  async updateProject(
    id: string,
    userId: string,
    data: UpdateProjectDto,
    file?: Express.Multer.File,
  ) {
    const project = await this.projectRepository.findOne({
      where: { id },
      relations: {
        user: true,
        skills: true,
      },
      select: {
        user: {
          id: true,
        },
        skills: {
          id: true,
        },
      },
    });

    if (!project) {
      throw new NotFoundException('There is no project with that Id !');
    }

    if (project.user.id !== userId) {
      throw new ForbiddenException('This project not yours !');
    }

    let imageUrl: string | undefined = project.image;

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

      // Add new image
      const uploadResult = await this.cloudinaryService.uploadImage(
        'projects',
        file,
      );
      imageUrl = uploadResult.secure_url;
    }

    const { skills, ...projectData } = data;

    Object.assign(project, { ...projectData, image: imageUrl });

    if (skills) {
      const parsedSkills =
        typeof skills === 'string' ? JSON.parse(skills) : skills;

      if (Array.isArray(parsedSkills)) {
        const existingSkillIds = project.skills
          ? project.skills.map((s) => s.id)
          : [];

        // Add all existing skill with new skills
        const allSkillIds = [...parsedSkills, ...existingSkillIds];

        // Use "Set" to make sure there is no duplicates into skills before send them to db
        const uniqueSkillIds = Array.from(new Set(allSkillIds));

        project.skills = uniqueSkillIds.map(
          (skillId: string) => ({ id: skillId }) as Skill,
        );
      }
    }

    return await this.projectRepository.save(project);
  }

  async deleteProject(id: string, userId: string) {
    const project = await this.projectRepository.findOne({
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

    if (!project) {
      throw new NotFoundException('There is no project with that Id !');
    }

    if (project.user.id !== userId) {
      throw new ForbiddenException('This project not yours !');
    }

    // Remove project image before removing project
    if (project.image) {
      const publicUrl = this.cloudinaryService.extractPublicId(project.image);
      if (publicUrl) {
        try {
          await this.cloudinaryService.removeImage(publicUrl);
        } catch (error) {
          console.error('Failed to delete image from Cloudinary:', error);
        }
      }
    }

    await this.projectRepository.remove(project);

    return { message: 'Project deleted successfully' };
  }
}
