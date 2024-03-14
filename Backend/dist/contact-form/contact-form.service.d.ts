import { Repository } from "typeorm";
import { ContactForm } from "./contact.entity";
import { ContactFormDto } from "./contact.dto";
export declare class ContactFormServices {
    contactFormRepository: Repository<ContactForm>;
    constructor(contactFormRepository: any);
    create(dto: ContactFormDto): Promise<ContactForm>;
}
