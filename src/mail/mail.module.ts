import { MailerModule } from "@nestjs-modules/mailer";
import { MailService } from "./mail.service";
import { Module } from "@nestjs/common";
import { join } from "path";
import { HandlebarsAdapter } from '@nestjs-modules/mailer/dist/adapters/handlebars.adapter';


@Module({
    imports: [
        MailerModule.forRootAsync({
            useFactory: () => ({
                transport: {
                    host: process.env.MAIL_HOST,
                    port: +(process.env.MAIL_PORT || 587),
                    secure: false,
                    auth: {
                        user: process.env.MAIL_USER,
                        pass: process.env.MAIL_PASS,
                    },
                    tls: {
                        rejectUnauthorized: false,
                    },
                },
                defaults: {
                    from: process.env.MAIL_FROM,
                },
                template: {
                    dir: join(process.cwd(), 'mail', 'templates'),
                    adapter: new HandlebarsAdapter(
                        {
                            uppercas: (v: string) => (v ?? '').toUpperCase(),
                            eq: (a: any, b: any) => a === b,
                            year: () => new Date().getFullYear(),
                        },
                        {
                            inlineCssEnabled: true,
                        }
                    ),
                    options: {
                        strict: true,
                    },
                },
            }),
        }),
    ],
    providers: [MailService],
    exports: [MailService]
})
export class MailModule { }