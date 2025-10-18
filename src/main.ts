import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { BadRequestException, ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(
    new ValidationPipe({
      //Pipes: transformar datos y valida
      whitelist: true,
      exceptionFactory: (errors) => {
        const messages = errors.map((err) =>
          Object.values(err.constraints ?? {}).join(', '),
        );
        return new BadRequestException(messages.join('. '));
      },
    }),
  );
  await app.listen(process.env.PORT ?? 3000, '0.0.0.0');
  console.log(`Server running on port ${process.env.PORT ?? 3000}`);
}
bootstrap();
