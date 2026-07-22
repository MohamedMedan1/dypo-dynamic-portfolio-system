import { UserService } from '@/user/user.service';
import { Injectable } from '@nestjs/common';
import { Resend } from 'resend';

@Injectable()
export class ContactService {
  private readonly resend = new Resend(process.env.RESEND_API_KEY);
  constructor(private readonly userService: UserService) {}

  async sendEmail(userName: string, data: any) {
    const user = await this.userService.findOneByName(userName);

    await this.resend.emails.send({
      from: process.env.Email!,
      replyTo: data.email,
      to: user?.email!,
      subject: data.subject,
      text: data.content,
    });

    return { message: 'Email send successfully !' };
  }
}
