import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {
  @Get()
  getHello(): string {
    return 'Hello World';
  }

  @Get('health')
  healthCheck(): object {
    return {
      status: 'ok',
      message: 'Hello World',
      timestamp: new Date().toISOString(),
    };
  }
}
