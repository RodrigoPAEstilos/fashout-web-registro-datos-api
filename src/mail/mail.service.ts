import { MailerService } from "@nestjs-modules/mailer";
import { Injectable } from "@nestjs/common";


type BrandInfo = {
    name: string;
    logoUrl?: string;
    tagline?: string;
    address?: string;
    supportUrl?: string;
    supportLabel?: string;
};

const BRAND_DEFAULT: BrandInfo = {
    name: 'Fashout',
    logoUrl: 'https://registrodatos.fashout.com.pe/assets/img/ico.svg',
    tagline: '-',
    address: '-',
    supportUrl: 'https://fashout.com/soporte',
    supportLabel: 'Centro de ayuda',
};

@Injectable()
export class MailService {
    constructor(private readonly mailer: MailerService) { }

    async sendWelcome(to: string, name: string, opts?: { actionUrl?: string; otp?: string, brand?: Partial<BrandInfo> }) {
        const brand = { ...BRAND_DEFAULT, ...(opts?.brand ?? {}) };
        await this.mailer.sendMail({
            to,
            subject: `Bienvenido, ${name}!`,
            template: 'welcome', // templates/welcome.hbs
            context: {
                subject: `Bienvenido, ${name}!`,
                preheader: 'Confirma tu cuenta y empieza a usar la plataforma.',
                name,
                code: opts?.otp,
                brand,
            },
        });
    }

    async sendGeneric(opts: { to: string; subject: string; html?: string; text?: string; cc?: string; bcc?: string }) {
        await this.mailer.sendMail(opts);
    }
}