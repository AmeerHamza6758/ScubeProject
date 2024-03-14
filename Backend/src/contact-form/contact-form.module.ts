import { Module } from '@nestjs/common';
import { ContactFormController } from './contact-form.controller';
import { ContactFormServices } from './contact-form.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ContactForm } from './contact.entity';

@Module({
    imports: [
        TypeOrmModule.forFeature([ContactForm])
    ],
    controllers: [ContactFormController],
    providers: [ContactFormServices]
})
export class ContactFormModule { }
