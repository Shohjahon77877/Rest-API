import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
} from '@nestjs/common';
import { Response } from 'express';
import { Prisma, Roles } from 'generated/prisma';

@Catch()
export class HttpExceptionFilter implements ExceptionFilter {
  catch(exception: any, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const roles = `[${Roles.DOCTOR} | ${Roles.NURSE} | ${Roles.SUPPORT}]`;

    let statusCode = HttpStatus.INTERNAL_SERVER_ERROR;
    let message = 'Internal server error';

    const prettyError = (ctr: string) => {
      return ctr.charAt(0).toLocaleUpperCase() + ctr.slice(1);
    };

    const notFound = (ctr: string) => {
      const word = ctr.slice(8, 16);
      return word.charAt(0).toLocaleUpperCase() + word.slice(1)
    }

    if (exception instanceof HttpException) {
      statusCode = exception.getStatus();
      message = exception.message;
    } else if (exception instanceof Prisma.PrismaClientKnownRequestError) {
      statusCode = HttpStatus.BAD_REQUEST;
      switch (exception.code) {
        case 'P2002':
          const target = String(exception.meta?.target);
          message = `${prettyError(target)} already exists`;
          break;
        case 'P2003':
          const constraint = String(exception.meta?.constraint);
          message = `${notFound(constraint)} not found by given id`;
          break;
        case 'P2025':
          statusCode = 404;
          message = 'Not found';
          break;
        default:
          message = 'Database request error';
      }
    } else if (exception instanceof Prisma.PrismaClientValidationError) {
      statusCode = HttpStatus.BAD_REQUEST;
      message = exception.message.split(')')[4].trimStart() + roles;
    }
    else if (exception instanceof Error) {
      message = exception.message || message;
    }

    response.status(statusCode).json({
      statusCode,
      message,
      timestamp: new Date().toISOString(),
    });
  }
}
