"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ContactFormServices = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const contact_entity_1 = require("./contact.entity");
const mailer_1 = require("@nestjs-modules/mailer");
let ContactFormServices = class ContactFormServices {
    constructor(contactFormRepository, mailerService) {
        this.contactFormRepository = contactFormRepository;
        this.mailerService = mailerService;
    }
    async create(dto) {
        const data = this.contactFormRepository.create(dto);
        return await this.contactFormRepository.save(data);
    }
    async sendMail(dto) {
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
        }
        catch (e) {
            console.error('Error sending email:', e);
            throw new Error('Failed to send email');
        }
    }
};
exports.ContactFormServices = ContactFormServices;
exports.ContactFormServices = ContactFormServices = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(contact_entity_1.ContactForm)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        mailer_1.MailerService])
], ContactFormServices);
//# sourceMappingURL=contact-form.service.js.map