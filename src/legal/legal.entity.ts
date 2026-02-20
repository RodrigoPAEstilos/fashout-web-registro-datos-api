import { Column, DeleteDateColumn, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity('legal')
export class Legal {
    @PrimaryGeneratedColumn('uuid')
    id: string;

    @Column({ type: 'varchar', length: 255 })
    title: string;
    
    @Column({ type: 'text' })
    content: string;

    @DeleteDateColumn({ name: 'deleted_at', type: 'timestamptz', nullable: true, select: false })
    deletedAt?: Date | null;

    @Column({ name: 'created_at', type: 'timestamptz', default: () => 'now()', select: false })
    createdAt: Date;

    @Column({ name: 'updated_at', type: 'timestamptz', default: () => 'now()', select: false })
    updatedAt: Date;
}