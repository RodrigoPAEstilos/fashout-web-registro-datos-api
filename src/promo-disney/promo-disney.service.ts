import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { PromoDisney } from './promo-disney.entity';
import { CreatePromoDisneyDto } from './dto/create-promo-disney.dto';
import { MailService } from '../mail/mail.service';
import { HttpServiceEx } from '../http/http.service';

@Injectable()
export class PromoDisneyService {
    constructor(
        @InjectRepository(PromoDisney)
        private readonly repo: Repository<PromoDisney>,
        private readonly mail: MailService,
        private readonly http: HttpServiceEx,
    ) { }

    async create(dto: CreatePromoDisneyDto) {
        dto.otp = this.generateOtp();
        const entity = this.repo.create(dto);
        const data = await this.repo.save(entity);
        await this.sendOtp(data.otp, data.code, {
            phone: data.phone,
            email: data.email,
            name: data.firstName,
        });
        return { id: data.id };
    }

    findAll() {
        return this.repo.find({ order: { createdAt: 'DESC' } });
    }

    generateOtp(): string {
        return Math.floor(100000 + Math.random() * 900000).toString();
    }

    getContact(id: number, columns: string[] = []) {
        const options: any = { where: { id } };
        if (columns.length > 0) options.select = columns;
        return this.repo.findOne(options);
    }

    async verifyOtp(otp: string, id: number): Promise<{ correct: boolean }> {
        return this.getContact(id, ['otp']).then((record) => {
            if (record && record.otp === otp) {
                record.otp = '';
                this.repo.update(id, record);
                return { correct: true };
            }
            return { correct: false };
        }).catch(() => ({ correct: false }));
    }

    async resendOtp(id: number) {
        const record = await this.getContact(id, ['otp', 'code', 'phone', 'email', 'firstName']);
        if (record) {
            record.otp = this.generateOtp();
            this.repo.update(id, record);
            await this.sendOtp(record.otp, record.code, {
                phone: record.phone,
                email: record.email,
                name: record.firstName,
            });
        }
        return { send: !(!record?.otp) };
    }

    async sendOtp(otp: string, media: string, contact: { phone: string; email: string; name: string }) {
        if (media === 'sms') {
            await this.sendSms(otp, contact.phone);
        } else if (media === 'email') {
            await this.sendMail(otp, contact.email, contact.name);
        }
    }

    async sendSms(otp: string, phone: string) {
        const res = await this.http.post(process.env.SMS_API!, {
            apiKey: 4416,
            country: 'PE',
            dial: 43434,
            message: `Su codigo de confirmacion es: ${otp}`,
            msisdns: [phone],
            tag: 'codigo-otp',
        }, {
            headers: { Authorization: process.env.SMS_AUTH! },
        });
        return res.data;
    }

    async sendMail(otp: string, email: string, name: string) {
        await this.mail.sendWelcome(email, name, { otp });
    }
}
