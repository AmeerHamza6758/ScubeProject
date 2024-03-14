import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors({
    origin: 'http://localhost:3001', // Replace with frontend URL
    credentials: true, // Allow credentials (cookies, authorization headers, etc.)
  });
  await app.listen(3000);
}
bootstrap();
