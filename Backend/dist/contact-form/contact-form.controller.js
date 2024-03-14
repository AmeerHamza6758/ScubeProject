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
exports.ContactFormController = void 0;
const contact_form_service_1 = require("./contact-form.service");
const common_1 = require("@nestjs/common");
const contact_dto_1 = require("./contact.dto");
let ContactFormController = class ContactFormController {
    constructor(contactFormServices) {
        this.contactFormServices = contactFormServices;
    }
    create(dto) {
        let errorMessage = '';
        if (dto.description == null || dto.description.trim() === "") {
            errorMessage = "Descrption should not me empty";
        }
        else if (dto.subject == null || dto.subject.trim() === "") {
            errorMessage = "Subject should not me empty";
        }
        else if (dto.email == null || dto.email.trim() === "") {
            errorMessage = "email should not me empty";
        }
        else if (dto.phone_no == null) {
            errorMessage = "Contact number should not me empty";
        }
        else if (dto.email == null || dto.email.trim()) {
            errorMessage = "Email should not me empty";
        }
        else if (dto.full_name == null || dto.full_name.trim()) {
            errorMessage = "Name should not me empty";
        }
        else {
            return this.contactFormServices.create(dto);
        }
    }
};
exports.ContactFormController = ContactFormController;
__decorate([
    (0, common_1.Post)(),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [contact_dto_1.ContactFormDto]),
    __metadata("design:returntype", void 0)
], ContactFormController.prototype, "create", null);
exports.ContactFormController = ContactFormController = __decorate([
    (0, common_1.Controller)('ContactUs'),
    __metadata("design:paramtypes", [contact_form_service_1.ContactFormServices])
], ContactFormController);
//# sourceMappingURL=contact-form.controller.js.map