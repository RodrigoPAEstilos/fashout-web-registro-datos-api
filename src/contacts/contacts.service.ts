import { Injectable } from "@nestjs/common";
import { CreateContactDto } from "./dto/create-contact.dto";
import { Contact } from "./contact.entity";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { MailService } from "../mail/mail.service";
import { HttpServiceEx } from "../http/http.service";


@Injectable()
export class ContactService {
    constructor (
        @InjectRepository(Contact)
        private readonly repo: Repository<Contact>,
        private readonly mail: MailService,
        private readonly http: HttpServiceEx
    ) { }

    async create(dto: CreateContactDto) {
        dto.otp = this.generateOtp();
        const entity = this.repo.create(dto);
        const data = await this.repo.save(entity);
        await this.sendOtp(data.otp, data.code, { phone: data.phone, email: data.email, name: data.firstName });
        return { id: data.id };
    }

    findAll() {
        return this.repo.find({ order: { createdAt: 'DESC' } });
    }

    generateOtp(): string {
        return Math.floor(100000 + Math.random() * 900000).toString();
    }

    getContact(idContact: string, columns: string[] = []) {
        const options: any = { where: { id: idContact } };
        if (columns.length > 0) {
            options.select = columns;
        }
        return this.repo.findOne(options);
    }

    async verifyOtp(otp: string, idContact: string): Promise<{ correct: boolean}> {
        return this.getContact(idContact, ['otp']).then((contact) => {
            if (contact && contact!.otp === otp) {
                contact.otp = '';
                this.repo.update(idContact, contact);
                return { correct: true};
            }
            return { correct: false};
        }).catch(() => {
            return { correct: false};
        });
    }

    async resendOtp(idContact: string) {
        const contact = await this.getContact(idContact, ['otp', 'code', 'phone', 'email', 'firstName']);
        if (contact) {
            contact.otp = this.generateOtp();
            this.repo.update(idContact, contact);
            await this.sendOtp(contact.otp, contact.code, { phone: contact.phone, email: contact.email, name: contact.firstName });
        }

        return { send: !(!contact?.otp) };
    }

    async sendOtp(otp: string, media: string, contact: { phone: string, email: string, name: string }) {
        try {
            if (media === 'sms') {
                await this.sendSms(otp, contact.phone);
            } else if (media === 'email') {
                await this.sendMail(otp, contact.email, contact.name);
            } 
        } catch (error) {
            throw error;
        }
    }

    async sendSms(opt: string, phone: string) {
        const res = await this.http.post(process.env.SMS_API!, {
            apiKey: 4416,
            country: "PE",
            dial: 43434,
            message: `Su codigo de confirmacion es: ${opt}`,
            msisdns: [phone],
            tag:"codigo-otp"
        }, {
            headers: {
                "Authorization": process.env.SMS_AUTH!
            }
        });

        return res.data;
    }

    async sendMail(otp: string, email: string, name: string) {
        await this.mail.sendWelcome(email, name, { otp: otp } );
    }
}