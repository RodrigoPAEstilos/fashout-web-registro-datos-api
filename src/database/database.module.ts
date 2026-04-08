import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DataSourceOptions } from 'typeorm';
import { Contact } from '../contacts/contact.entity';
import { Legal } from '../legal/legal.entity';
import { PromoDisney } from '../promo-disney/promo-disney.entity';

const ssl =
    process.env.DB_SSL === 'true'
        ? {
            ssl: {
                rejectUnauthorized: process.env.DB_SSL_REJECT_UNAUTHORIZED === 'true',
            },
        }
        : {};

const options: DataSourceOptions = {
    type: 'postgres',
    host: process.env.DB_HOST,
    port: +(process.env.DB_PORT || 5432),
    username: process.env.DB_USER,
    password: process.env.DB_PASS,
    database: process.env.DB_NAME,
    entities: [Contact, Legal, PromoDisney],
    synchronize: false,
    ...ssl,
};

@Module({
    imports: [TypeOrmModule.forRoot(options)],
})
export class DatabaseModule { }