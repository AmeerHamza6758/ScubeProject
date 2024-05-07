import { ContactFormServices } from './contact-form.service';
import { ContactFormDto } from "./contact.dto";
export declare class ContactFormController {
    private readonly contactFormServices;
    constructor(contactFormServices: ContactFormServices);
    handleContactRequest(dto: ContactFormDto): Promise<{
        savedData: import("./contact.entity").ContactForm;
        emailResult: any;
    }>;
}
