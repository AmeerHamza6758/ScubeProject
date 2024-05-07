import { Repository } from "typeorm";
import { ContactForm } from "./contact.entity";
import { ContactFormDto } from "./contact.dto";
import { MailerService } from '@nestjs-modules/mailer';
export declare class ContactFormServices {
    private contactFormRepository;
    private readonly mailerService;
    constructor(contactFormRepository: Repository<ContactForm>, mailerService: MailerService);
    create(dto: ContactFormDto): Promise<ContactForm>;
    sendMail(dto: ContactFormDto): Promise<any>;
}
