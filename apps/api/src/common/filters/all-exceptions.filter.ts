import {
    ExceptionFilter,
    Catch,
    ArgumentsHost,
    HttpException,
    HttpStatus,
    Logger,
} from '@nestjs/common';
import { HttpAdapterHost } from '@nestjs/core';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
    private readonly logger = new Logger(AllExceptionsFilter.name);

    constructor(private readonly httpAdapterHost: HttpAdapterHost) { }

    catch(exception: unknown, host: ArgumentsHost): void {
        const { httpAdapter } = this.httpAdapterHost;
        const ctx = host.switchToHttp();




        const httpStatus =
            exception instanceof HttpException
                ? exception.getStatus()
                : HttpStatus.INTERNAL_SERVER_ERROR;


        let message: any = 'Internal server error';

        if (exception instanceof HttpException) {

            const resp = exception.getResponse();
            message = typeof resp === 'string' ? resp : (resp as any).message || resp;
        } else {


            this.logger.error(
                `[Unhandled Exception] ${(exception as Error).message}`,
                (exception as Error).stack,
            );
        }


        const responseBody = {
            statusCode: httpStatus,
            timestamp: new Date().toISOString(),
            path: httpAdapter.getRequestUrl(ctx.getRequest()),
            message,
        };


        httpAdapter.reply(ctx.getResponse(), responseBody, httpStatus);
    }
}
