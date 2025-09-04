import { Injectable } from "@nestjs/common";
import { CreateContactDto } from "./dto/create-contact.dto";
import { Contact } from "./contact.entity";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";


@Injectable()
export class ContactService {
    constructor (
        @InjectRepository(Contact)
        private readonly repo: Repository<Contact>,
    ) { }

    create(dto: CreateContactDto) {
        const entity = this.repo.create(dto);
        return this.repo.save(entity);
    }

    findAll() {
        return this.repo.find({ order: { createdAt: 'DESC' } });
    }
}