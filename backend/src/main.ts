import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  // Глобальная валидация DTO
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true,
    transform: true,
  }));

  // Настройка Swagger (доступен по /api)
  const config = new DocumentBuilder()
    .setTitle('AutoService API')
    .setDescription('Финальный проект КТ6')
    .setVersion('1.0')
    .addBearerAuth() // Для JWT токенов
    .build();
  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api', app, document);

  await app.listen(3000);
  console.log(`Application is running on: http://localhost:3000`);
  console.log(`Swagger is running on: http://localhost:3000/api`);
}
bootstrap();