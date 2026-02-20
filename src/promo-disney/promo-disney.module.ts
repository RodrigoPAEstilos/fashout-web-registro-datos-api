import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PromoDisney } from './promo-disney.entity';
import { PromoDisneyService } from './promo-disney.service';
import { PromoDisneyController } from './promo-disney.controller';
import { MailModule } from '../mail/mail.module';
import { HttpExModule } from '../http/http.module';

@Module({
    imports: [
        TypeOrmModule.forFeature([PromoDisney]),
        HttpExModule,
        MailModule,
    ],
    controllers: [PromoDisneyController],
    providers: [PromoDisneyService],
})
export class PromoDisneyModule { }
