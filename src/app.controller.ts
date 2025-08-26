import { Controller, Get, Header, HttpStatus, Res } from '@nestjs/common';
import { AppService } from './app.service';
import type { Response } from 'express';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get('/*')
  @Header('Cache-Control', 'no-store')
  getHello(@Res() res: Response): any {
    // return this.appService.getHello();
    return res.status(HttpStatus.OK).json([
      {
        message: 'this is a test api for Joel Almeida'
      }
    ]);
  }
}
