import { Injectable } from "@nestjs/common";
import { Legal } from "./legal.entity";
import { ILike, Repository } from "typeorm";
import { InjectRepository } from "@nestjs/typeorm";

@Injectable()
export class LegalService {
    constructor (
        @InjectRepository(Legal)
        private readonly repo: Repository<Legal>,
    ) {}

    async findAll(page: number = 1, limit: number = 10, title?: string) {
        const [items, total] = await this.repo.findAndCount({
            select: {
                id: true,
                title: true,
            },
            where: title ? { title: ILike(`%${title}%`) } : {},
            order: { createdAt: 'DESC' },
            skip: (page - 1) * limit,
            take: limit,
        });

        return {
            items,
            meta: {
                total,
                page,
                limit,
                totalPages: Math.ceil(total / limit)
            }
        };
    }

    async findOne(id: string) {
        return this.repo.findOne({ where: { id } });
    }

    async create(data: Partial<Legal>) {
        return this.repo.save(data);
    }

    async update(id: string, data: Partial<Legal>) {
        return this.repo.update(id, data);
    }

    async delete(id: string) {
        return this.repo.softDelete(id);
    }

}