import { Body, ClassSerializerInterceptor, Controller, Patch, Post, Req, UseGuards, UseInterceptors } from '@nestjs/common';
import { AuthService } from './auth.service';
import { SignupDto } from './dtos/signup.dto';
import { LoginDto } from './dtos/login.dto';
import { changePasswordDto } from './dtos/change-password.dto';
import { AuthGuard } from '@/guards/auth.guard';
import { CurrentUser } from '@/decorators/CurrentUser.decorator';
import { GetUserInterceptor } from '@/interceptors/GetUserInterceptor.interceptor';
import { User } from '@/user/user.entity';

@Controller('auth')
@UseInterceptors(ClassSerializerInterceptor)
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('/signup')
  async signup(@Body() data: SignupDto) {
    return this.authService.signup(data);
  }

  @Post('/login')
  async login(@Body() data: LoginDto) {
    return this.authService.login(data);
  }
  
  @Patch('/change-password')
  @UseGuards(AuthGuard)
  @UseInterceptors(GetUserInterceptor)
  async changePassword(@Body() data: changePasswordDto, @CurrentUser() User: User) {
    return this.authService.changePassword(data,User);
  }
}
