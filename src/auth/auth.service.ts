import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { SignupDto } from './dtos/signup.dto';
import { LoginDto } from './dtos/login.dto';
import { UserService } from '@/user/user.service';
import * as bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';
import { changePasswordDto } from './dtos/change-password.dto';
import { User } from '@/user/user.entity';

@Injectable()
export class AuthService {
  constructor(
    private readonly userService: UserService,
    private readonly jwtService: JwtService,
  ) {}

  async signup(data: SignupDto) {
    const { password, passwordConfirm } = data;

    if (password !== passwordConfirm) {
      throw new BadRequestException("Passwords don't match");
    }

    const user = await this.userService.create(data);

    const token = await this.jwtService.signAsync({ id: user?.id });

    return { user, token };
  }

  async login(data: LoginDto) {
    const { email, password } = data;

    const user = await this.userService.findOneByEmail(email);

    if (!user || !(await bcrypt.compare(password, user.password))) {
      throw new NotFoundException('Email or password is an incorrect !');
    }

    const token = await this.jwtService.signAsync({ id: user?.id });

    return { user, token };
  }

  async changePassword(data: changePasswordDto, user: User) {
    const { oldPassword, newPassword, newPasswordConfirm } = data;

    if (!user || !(await bcrypt.compare(oldPassword, user.password))) {
      throw new NotFoundException('Email or password is an incorrect !');
    }

    // Check if oldPass equal to newPass
    if (oldPassword === newPassword) {
      throw new BadRequestException(
        'New password cannot be the same as the old password!',
      );
    }

    // Check if user confirmedPassword
    if (newPassword !== newPasswordConfirm) {
      throw new BadRequestException("Passwords don't match");
    }

    const hashedPassword = await bcrypt.hash(newPassword, 10);

    await this.userService.updatePassword(user.id, hashedPassword);

    const token = await this.jwtService.signAsync({ id: user?.id });

    return { user, token };
  }
}
