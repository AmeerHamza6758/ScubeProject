import { ContactFormServices } from './contact-form.service';
import { Body, Controller, Post } from "@nestjs/common";
import { ContactFormDto } from "./contact.dto";

@Controller('contactUs')
export class ContactFormController {
    constructor(private readonly contactFormServices: ContactFormServices) { }

    @Post()
    async handleContactRequest(@Body() dto: ContactFormDto) {
        console.log("Request received");

        const savedData = await this.contactFormServices.create(dto);

        const emailResult = await this.contactFormServices.sendMail(dto);

        return { savedData, emailResult };
    }
}

