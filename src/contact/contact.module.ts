import { Module } from '@nestjs/common';
import { ContactController } from './contact.controller';
import { ContactService } from './contact.service';
import { UserModule } from '@/user/user.module';

@Module({
  imports:[UserModule],
  controllers: [ContactController],
  providers: [ContactService]
})
export class ContactModule {}
