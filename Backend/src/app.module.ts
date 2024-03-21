import { Module } from '@nestjs/common';
import { ContactFormModule } from './contact-form/contact-form.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ConfigModule } from '@nestjs/config';
import { ContactForm } from './contact-form/contact.entity';
import { MysqlConnectionOptions } from 'typeorm/driver/mysql/MysqlConnectionOptions';
import { AdminModule } from './admin/admin.module';
import { SubscriptionModule } from './subscription/subscription.module';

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
      entities: [ContactForm],
      synchronize: true,
      logging: true,
      autoLoadEntities: true,
      migrationsRun: true,
      migrations: [],
    } as MysqlConnectionOptions),
    ContactFormModule,
    AdminModule,
    SubscriptionModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule { }