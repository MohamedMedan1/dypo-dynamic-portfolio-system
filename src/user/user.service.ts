import { Injectable, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { SignupDto } from '@/auth/dtos/signup.dto';
import { ProfileService } from '@/profile/profile.service';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User) private readonly userRepository: Repository<User>,
    private readonly profileService: ProfileService,
  ) {}

  async findOne(id: string): Promise<User | null> {
    const user = await this.userRepository.findOne({
      where: { id },
      relations: {
        profile: true,
      },
    });

    if (!user) {
      throw new NotFoundException('There is no user with that id');
    }

    return user;
  }

  async create(data: SignupDto): Promise<User> {
    const user = this.userRepository.create(data);

    const profile = await this.profileService.createProfile(
      `Hi, my name is ${user.name.split(' ')[0]}`,
    );

    user.profile = profile;

    await this.userRepository.save(user);

    return user;
  }

  async findOneByEmail(email: string): Promise<User | null> {
    const user = await this.userRepository.findOneBy({ email });

    if (!user) {
      throw new NotFoundException('There is no user with that email');
    }

    return user;
  }

  async findOneByName(name: string): Promise<User | null> {
    const user = await this.userRepository.findOneBy({ name });
    
    if (!user) {
      throw new NotFoundException('There is no user with that name');
    }

    return user;
  }

  async updatePassword(id: string, hashedPassword: string): Promise<void> {
    await this.userRepository.update(id, { password: hashedPassword });
  }
}
