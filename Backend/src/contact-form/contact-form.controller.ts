import { ContactFormServices } from './contact-form.service';
import { Body, Controller, Post } from "@nestjs/common";
import { ContactFormDto } from "./contact.dto";

@Controller('ContactUs')
export class ContactFormController {
    constructor(private readonly contactFormServices: ContactFormServices) { }

    @Post()
    create(@Body() dto: ContactFormDto) {
        let errorMessage = '';
        if (dto.description == null || dto.description.trim() === ""){
            errorMessage = "Descrption should not me empty"
        } else if (dto.subject == null || dto.subject.trim() === "")
        {
            errorMessage = "Subject should not me empty"
        }
        else if (dto.email == null || dto.email.trim() === "")
        {
            errorMessage = "email should not me empty"
        }
        else if (dto.phone_no == null)
        {
            errorMessage = "Contact number should not me empty"
        }
        else if (dto.email == null || dto.email.trim())
        {
            errorMessage = "Email should not me empty"
        }
        else if (dto.full_name == null || dto.full_name.trim())
        {
            errorMessage = "Name should not me empty"
        }
        else
        {
            return this.contactFormServices.create(dto)
        }
    }
}