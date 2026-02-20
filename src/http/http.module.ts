import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { HttpServiceEx } from './http.service';


@Module({
  imports: [
    HttpModule.register({
      timeout: 10000,         // 10s
      maxRedirects: 5,
    }),
  ],
  providers: [HttpServiceEx],
  exports: [HttpServiceEx],
})
export class HttpExModule {}