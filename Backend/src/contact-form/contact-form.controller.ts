import { ContactFormServices } from './contact-form.service';
import { Body, Controller, Post } from "@nestjs/common";
import { ContactFormDto } from "./contact.dto";

@Controller('ContactUs')
export class ContactFormController {
    constructor(private readonly contactFormServices: ContactFormServices) { }

    @Post()
    create(@Body() dto: ContactFormDto) {
      
            return this.contactFormServices.create(dto)
        
    }
}