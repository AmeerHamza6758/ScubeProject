import { ContactFormServices } from './contact-form.service';
import { ContactFormDto } from "./contact.dto";
export declare class ContactFormController {
    private readonly contactFormServices;
    constructor(contactFormServices: ContactFormServices);
    create(dto: ContactFormDto): Promise<import("./contact.entity").ContactForm>;
}
