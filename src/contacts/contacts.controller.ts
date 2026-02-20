import { Body, Controller, Get, Post, Req } from '@nestjs/common';
import { ContactService } from "./contacts.service";
import { CreateContactDto } from "./dto/create-contact.dto";
import { detectBrowser, detectDevice, detectOS, extractClientIp } from '../common/ua-helpers';

@Controller('contacts')
export class ContactsController {
    constructor(
        private readonly service: ContactService,
    ) { }

    @Post()
    async create(
        @Body() dto: CreateContactDto,
        @Req() req: Request
    ) {
        const userAgent = (req.headers['user-agent'] as string | undefined) ?? null;
        const ipAddress = extractClientIp(req.headers, (req as any).socket?.remoteAddress ?? null) ?? "";
        const browser = detectBrowser(userAgent || undefined);
        const platform = detectOS(userAgent || undefined);
        const device = detectDevice(userAgent || undefined);

        const categories =
            Array.isArray(dto.categories)
                ? dto.categories
                : typeof (dto as any).categories === 'string'
                    ? (dto as any).categories.split(',').map(s => s.trim()).filter(Boolean)
                    : undefined;

        const meta = {
            userAgent,
            ipAddress,
            browser,
            platform,
            device,
        };

        return await this.service.create({
            ...dto,
            userAgent: meta.userAgent || undefined,
            ipAddress: meta.ipAddress,
            browser: meta.browser || undefined,
            platform: meta.platform || undefined,
            device: meta.device,
            categories
        });
    }

    @Get()
    list() {
        return this.service.findAll();
    }

    @Post("resend")
    async resend(
        @Body() dto: { id: string }
    ) {
        return await this.service.resendOtp(dto.id);
    }

    @Post("verify")
    async verify(
        @Body() dto: { id: string, code: string }
    ) {
        return await this.service.verifyOtp(dto.code, dto.id);
    }

    extractClientIp(req: Request): string | null {
        const xff = (req.headers['x-forwarded-for'] as string | undefined)
            ?.split(',')
            .map(s => s.trim())
            .filter(Boolean)[0];

        const ip =
            xff ||
            (req.headers['x-real-ip'] as string | undefined) ||
            (req.headers['cf-connecting-ip'] as string | undefined) ||
            (req as any).socket?.remoteAddress ||
            null;

        return ip ? ip.replace(/^::ffff:/, '') : null;
    }
}