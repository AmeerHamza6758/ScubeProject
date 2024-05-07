"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const contact_form_module_1 = require("./contact-form/contact-form.module");
const typeorm_1 = require("@nestjs/typeorm");
const config_1 = require("@nestjs/config");
const contact_entity_1 = require("./contact-form/contact.entity");
const admin_module_1 = require("./admin/admin.module");
const subscription_module_1 = require("./subscription/subscription.module");
const subscription_entity_1 = require("./subscription/entities/subscription.entity");
const mailer_1 = require("@nestjs-modules/mailer");
const SMTPTransport = require("nodemailer/lib/smtp-transport");
const path = require("path");
const handlebars_adapter_1 = require("@nestjs-modules/mailer/dist/adapters/handlebars.adapter");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({ isGlobal: true }),
            typeorm_1.TypeOrmModule.forRoot({
                type: 'mysql',
                host: process.env.DB_HOST,
                port: +process.env.DB_PORT,
                username: process.env.DB_USERNAME,
                password: process.env.DB_PASSWORD,
                database: process.env.DB_NAME,
                entities: [contact_entity_1.ContactForm, subscription_entity_1.Subscription],
                synchronize: true,
                logging: true,
                autoLoadEntities: true,
                migrationsRun: true,
                migrations: [],
            }),
            mailer_1.MailerModule.forRoot({
                transport: new SMTPTransport({
                    host: process.env.MAIL_HOST,
                    port: parseInt(process.env.MAIL_PORT) ?? 587,
                    secure: true,
                    debug: true,
                    logger: true,
                    tls: {
                        ciphers: "SSLv3"
                    },
                    auth: {
                        user: process.env.MAIL_USER,
                        pass: process.env.MAIL_PASSWORD,
                    },
                }),
                defaults: {
                    from: process.env.DEFAULT_MAIL_FROM,
                    name: process.env.APP_NAME,
                    replyTo: 'Suleman.ali303@gmail.com',
                },
                template: {
                    dir: path.join(__dirname, '/templates'),
                    adapter: new handlebars_adapter_1.HandlebarsAdapter(),
                    options: {
                        strict: true,
                    },
                },
            }),
            contact_form_module_1.ContactFormModule,
            admin_module_1.AdminModule,
            subscription_module_1.SubscriptionModule,
        ],
        controllers: [],
        providers: [],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map