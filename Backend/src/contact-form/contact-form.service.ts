import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { ContactForm } from "./contact.entity";
import { ContactFormDto } from "./contact.dto";
import { MailerService } from '@nestjs-modules/mailer';

@Injectable()
export class ContactFormServices {
    constructor(
        @InjectRepository(ContactForm) private contactFormRepository: Repository<ContactForm>,
        private readonly mailerService: MailerService,
    ) { }

    async create(dto: ContactFormDto) {
        const data = this.contactFormRepository.create(dto);
        return await this.contactFormRepository.save(data);
    }

    async sendMail(dto: ContactFormDto) {
        try {
            return await this.mailerService.sendMail({
                to: dto.email,
                from: {
                    address: process.env.DEFAULT_MAIL_FROM,
                    name: process.env.APP_NAME,
                },
                cc: 'suleman.ali303@gmail.com',
                template: './welcome',
                subject: "Welcom To SCube",
                context: {
                    userFirstName: dto.full_name,
                    message: dto.description,
                    phoneNumber: dto.phone_no,
                    subject: dto.subject,
                },
            });
        } catch (e) {
            // Log the error and handle it accordingly
            console.error('Error sending email:', e);
            throw new Error('Failed to send email');
        }
    }
}
