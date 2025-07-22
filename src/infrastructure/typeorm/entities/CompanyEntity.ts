import { Entity, PrimaryColumn, Column } from 'typeorm';
import { CompanyType } from '../../../domain/value-objects/CompanyType';

@Entity('companies')
export class CompanyEntity {
  @PrimaryColumn('uuid') id!: string;
  @Column() name!: string;
  @Column() cuit!: string;
  @Column({ type: 'enum', enum: CompanyType }) type!: CompanyType;
  @Column({ type: 'timestamptz' }) createdAt!: Date;
  @Column({ type: 'timestamptz', nullable: true }) lastTransferAt?: Date;
}