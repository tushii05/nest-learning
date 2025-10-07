import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import { HttpErrorFilter } from './common/filters/http-exception.filter';
import { ensureDatabaseExists } from './utils/create-database';

async function bootstrap() {
  await ensureDatabaseExists();
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe());
  app.useGlobalFilters(new HttpErrorFilter())
  const PORT = process.env.PORT || 3000
  await app.listen(PORT);
  console.log(`server run on ${PORT}`);
}
bootstrap();
