import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, {
    cors: true, // ← Importante: habilita CORS desde la creación
  });
  
  app.enableCors({
    origin: '*',
    credentials: true,
    methods: ['GET', 'POST'], // ← Agrega métodos
  });

  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      forbidNonWhitelisted: true,
      transform: true,
    }),
  );

  await app.listen(4000);
  console.log(`✅ Servidor corriendo en: http://localhost:4000`);
}
bootstrap();