import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { ContactForm } from "./contact.entity";
import { ContactFormDto } from "./contact.dto";

@Injectable()
export class ContactFormServices{
contactFormRepository : Repository<ContactForm>
    constructor(@InjectRepository(ContactForm) contactFormRepository){
        this.contactFormRepository=contactFormRepository;
    }
     async create(dto:ContactFormDto){
        const data = this.contactFormRepository.create(dto)
        return await this.contactFormRepository.save(data)
     }

     }