import { Entity, PrimaryColumn, Column } from 'typeorm';

@Entity('bank_transfers')
export class BankTransferEntity {
  @PrimaryColumn('uuid') id!: string;
  @Column('uuid') companyId!: string;
  @Column() debitAccount!: string;
  @Column() creditAccount!: string;
  @Column('numeric') amount!: number;
  @Column({ type: 'timestamptz' }) movementDate!: Date;
}