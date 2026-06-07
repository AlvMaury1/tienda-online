import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { apiReference } from '@scalar/nestjs-api-reference';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.enableCors(
    {
      origin: process.env.CORS_ORIGIN ??'http://localhost:5173',
      methods: ['GET,HEAD,PUT,PATCH,POST,DELETE'],
      allowedHeaders: ['Content-Type', 'Authorization'],
    }
  );
  app.useGlobalPipes(new ValidationPipe());

  const config = new DocumentBuilder()
    .setTitle('Tienda Online API')
    .setDescription('API REST para gestión de tienda online')
    .setVersion('1.0')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  app.use('/api-docs', apiReference({ content: document }));

  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
// secret: process.env.SECRET_WORD ||"mi palabra secreta 123456"
//  docker build -t tienda-online .
//docker run -p 3000:3000 --env-file .env tienda-online
