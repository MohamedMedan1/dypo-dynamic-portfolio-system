import { Controller,Post,Body, Param } from '@nestjs/common';
import { ContactService } from './contact.service';

@Controller('contact')
export class ContactController {
  constructor(private readonly contactService:ContactService) { }
  
  @Post("/:userName")
  createContact(@Param("userName")userName:string,@Body() data:any) {
    return this.contactService.sendEmail(userName,data);
  }
}
