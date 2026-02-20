import { Module } from "@nestjs/common";
import { ContactsController } from "./contacts.controller";
import { ContactService } from "./contacts.service";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Contact } from "./contact.entity";
import { MailModule } from "../mail/mail.module";
import { HttpExModule } from "../http/http.module";


@Module({
    imports: [
        TypeOrmModule.forFeature([Contact]),
        HttpExModule,
        MailModule
    ],
    controllers: [ContactsController],
    providers: [ContactService]
})
export class ContactsModule {}