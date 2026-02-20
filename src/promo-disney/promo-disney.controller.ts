import { Body, Controller, Get, Post, Req } from '@nestjs/common';
import { PromoDisneyService } from './promo-disney.service';
import { CreatePromoDisneyDto } from './dto/create-promo-disney.dto';
import { detectBrowser, detectDevice, detectOS, extractClientIp } from '../common/ua-helpers';

@Controller('promo-disney')
export class PromoDisneyController {
    constructor(private readonly service: PromoDisneyService) { }

    @Post()
    async create(
        @Body() dto: CreatePromoDisneyDto,
        @Req() req: Request,
    ) {
        const userAgent = (req.headers['user-agent'] as string | undefined) ?? null;
        const ipAddress = extractClientIp(req.headers, (req as any).socket?.remoteAddress ?? null) ?? '';
        const browser = detectBrowser(userAgent || undefined);
        const platform = detectOS(userAgent || undefined);
        const device = detectDevice(userAgent || undefined);

        const categories =
            Array.isArray(dto.categories)
                ? dto.categories
                : typeof (dto as any).categories === 'string'
                    ? (dto as any).categories.split(',').map((s: string) => s.trim()).filter(Boolean)
                    : undefined;

        return await this.service.create({
            ...dto,
            userAgent: userAgent || undefined,
            ipAddress,
            browser: browser || undefined,
            platform: platform || undefined,
            device,
            categories,
        });
    }

    @Get()
    list() {
        return this.service.findAll();
    }

    @Post('resend')
    async resend(@Body() dto: { id: number }) {
        return await this.service.resendOtp(dto.id);
    }

    @Post('verify')
    async verify(@Body() dto: { id: number; code: string }) {
        return await this.service.verifyOtp(dto.code, dto.id);
    }
}
