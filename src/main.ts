import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module.js';
import { NodeAdapter } from '@nestjs/platform-node';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule, new NodeAdapter);

app.useGlobalPipes(new ValidationPipe({
  whitelist:true,
  forbidNonWhitelisted:true,
  transform:true
}))



  await app.listen(process.env.PORT ?? 3000);
}
await bootstrap();
