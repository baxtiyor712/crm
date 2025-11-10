import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule); // 🏗️ NestJS ilovasini yaratish
  await app.listen(process.env.PORT ?? 3000, () => { // 🚀 Serverni ishga tushurish
    console.log(`http://localhost:${process.env.PORT}/graphql`); // 🌐 GraphQL endpoint
  });
}
bootstrap(); // 🔑 Bootstrap funksiyasini chaqirish
