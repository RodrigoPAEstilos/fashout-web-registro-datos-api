import { Entity, Column, PrimaryGeneratedColumn, CreateDateColumn, UpdateDateColumn } from 'typeorm';

@Entity('promo_disney')
export class PromoDisney {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ name: 'first_name', length: 80 })
    firstName: string;

    @Column({ name: 'last_name', length: 80 })
    lastName: string;

    @Column()
    email: string;

    @Column({ name: 'phone', length: 9 })
    phone: string;

    @Column({ name: 'doc_type' })
    docType: string;

    @Column({ name: 'doc_number', length: 12 })
    docNumber: string;

    @Column()
    carrier: string;

    @Column()
    code: string;

    @Column('text', { array: true, nullable: true })
    categories?: string[] | null;

    @Column()
    ubigeo: string;

    @Column({ name: 'user_agent', nullable: true })
    userAgent: string;

    @Column({ name: 'ip_address', default: '' })
    ipAddress: string;

    @Column({ nullable: true })
    browser: string;

    @Column({ nullable: true })
    platform: string;

    @Column({ nullable: true })
    device: string;

    @Column({ name: 'is_subscribed', default: false })
    isSubscribed: boolean;

    @Column({ name: 'otp', nullable: true, select: false })
    otp: string;

    @Column({ name: 'origin_id', default: '1' })
    originId: string;

    @Column({ name: 'invoice_number', nullable: true })
    invoiceNumber: string;

    @CreateDateColumn({ name: 'created_at' })
    createdAt: Date;

    @UpdateDateColumn({ name: 'updated_at' })
    updatedAt: Date;
}
