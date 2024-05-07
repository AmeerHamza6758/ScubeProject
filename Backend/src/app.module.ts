import { Module } from '@nestjs/common';
import { ContactFormModule } from './contact-form/contact-form.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { ContactForm } from './contact-form/contact.entity';
import { AdminModule } from './admin/admin.module';
import { SubscriptionModule } from './subscription/subscription.module';
import { Subscription } from './subscription/entities/subscription.entity';
import { MailerModule } from '@nestjs-modules/mailer';
import * as SMTPTransport from 'nodemailer/lib/smtp-transport';
import * as path from 'path';
import { HandlebarsAdapter } from '@nestjs-modules/mailer/dist/adapters/handlebars.adapter';
@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.DB_HOST,
      port: +process.env.DB_PORT,
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
      entities: [ContactForm, Subscription],
      synchronize: true,
      logging: true,
      autoLoadEntities: true,
      migrationsRun: true,
      migrations: [],
    }),
    
    MailerModule.forRoot({
      transport: new SMTPTransport({
        host: process.env.MAIL_HOST,
        port: parseInt(process.env.MAIL_PORT) ?? 587,
        secure: true,
        debug: true,
        logger: true,
        tls :{
          ciphers:"SSLv3"
        },
        // requireTLS: process.env.MAIL_TLS == 'true',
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
        adapter: new HandlebarsAdapter(),
        options: {
          strict: true,
        },
      },
    }),
    ContactFormModule,
    AdminModule,
    SubscriptionModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
