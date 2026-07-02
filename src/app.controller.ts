import { Controller, Get, Param } from '@nestjs/common';
import { AppService } from './app.service';

@Controller('lol')
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('test')
  getHello1(): string {
    return 'Hello Budi!';
  }
  @Get('test2/:id')
  getHello2(@Param('id') id: string): string {
    return `Hello World!` + id;
  }
}
