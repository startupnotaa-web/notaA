import 'reflect-metadata';
import 'dotenv/config';
import { HttpAdapterHost, NestFactory } from '@nestjs/core';
import { FastifyAdapter, NestFastifyApplication } from '@nestjs/platform-fastify';
import { AppModule } from './app.module';
import { CORS_OPTIONS } from './common/cors';
import { initSentry, SentryExceptionFilter } from './common/sentry';

async function bootstrap() {
  initSentry();
  const app = await NestFactory.create<NestFastifyApplication>(
    AppModule,
    new FastifyAdapter({
      logger: {
        level: process.env.LOG_LEVEL ?? 'info',
        redact: {
          paths: ['req.headers.authorization', 'req.headers.cookie', 'req.headers["x-api-key"]'],
          censor: '[REDACTED]',
        },
      },
      disableRequestLogging: true,
    }),
  );
  app.useGlobalFilters(new SentryExceptionFilter(app.get(HttpAdapterHost).httpAdapter));

  // Loga somente o template da rota e os metadados operacionais, nunca URL ou Origin brutos.
  const fastify = app.getHttpAdapter().getInstance();
  fastify.addHook('onResponse', (request, reply, done) => {
    request.log.info(
      {
        requestId: request.id,
        method: request.method,
        route: request.routeOptions.url ?? 'unmatched',
        statusCode: reply.statusCode,
        durationMs: Math.round(reply.elapsedTime),
      },
      'http.request.completed',
    );
    done();
  });

  app.enableCors(CORS_OPTIONS);
  const port = Number(process.env.PORT ?? 3001);
  await app.listen(port, '0.0.0.0');
  fastify.log.info({ port }, 'api.started');
}

bootstrap();
