import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import type { FastifyReply, FastifyRequest } from 'fastify';

/**
 * Filtro global de exceções — captura TUDO que não foi tratado antes de chegar
 * ao cliente (doc 03 §4). Garante:
 *  1. Registra metadados seguros do erro sem corpo, URL ou mensagem bruta.
 *  2. Resposta JSON padronizada `{ error: { code, message } }` — consistente
 *     com o contrato que o frontend (`ApiError`) espera.
 *  3. Nunca vaza detalhes internos (stack/query) para o cliente em produção.
 */
@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  private readonly logger = new Logger('AllExceptionsFilter');

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const reply = ctx.getResponse<FastifyReply>();
    const request = ctx.getRequest<FastifyRequest>();
    const requestContext = {
      requestId: request.id,
      method: request.method,
      route: request.routeOptions.url ?? 'unmatched',
    };

    // Se o NestJS já enviou a resposta (ex: streaming), não faz nada.
    if (reply.sent) return;

    let status: number;
    let code: string;
    let message: string;

    if (exception instanceof HttpException) {
      status = exception.getStatus();
      const body = exception.getResponse();
      // O NestJS pode devolver string ou objeto — normalizamos.
      if (typeof body === 'string') {
        code = HttpStatus[status] ?? 'UNKNOWN_ERROR';
        message = body;
      } else if (typeof body === 'object' && body !== null) {
        const obj = body as Record<string, unknown>;
        const nested = obj.error as Record<string, unknown> | undefined;
        code = (nested?.code as string) ?? (obj.error as string) ?? HttpStatus[status] ?? 'UNKNOWN_ERROR';
        message = (nested?.message as string) ?? (obj.message as string) ?? 'Erro inesperado.';
      } else {
        code = 'UNKNOWN_ERROR';
        message = 'Erro inesperado.';
      }
    } else {
      // Erro não-HTTP (Drizzle, postgres.js, TypeError, etc.) — sempre 500.
      status = HttpStatus.INTERNAL_SERVER_ERROR;
      code = 'INTERNAL_SERVER_ERROR';
      message = 'Erro interno do servidor. Tente novamente em instantes.';
    }

    // Mensagens/stack de exceções podem carregar SQL ou dados enviados pelo aluno.
    if (status >= 500) {
      this.logger.error(
        JSON.stringify({
          evento: 'http.request.failed',
          ...requestContext,
          status,
          code,
          tipoErro: exception instanceof Error ? exception.name : 'desconhecido',
        }),
      );
    } else {
      this.logger.warn(JSON.stringify({ evento: 'http.request.rejected', ...requestContext, status, code }));
    }

    reply.status(status).send({ error: { code, message } });
  }
}
