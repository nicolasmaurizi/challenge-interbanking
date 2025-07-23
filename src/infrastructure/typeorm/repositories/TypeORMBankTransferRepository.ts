import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { BankTransfer } from '../../../domain/entities/BankTransfer';
import { BankTransferEntity } from '../entities/BankTransferEntity';
import { BankTransferRepository } from '../../../domain/repositories/BankTransferRepository';

@Injectable()
export class TypeORMBankTransferRepository implements BankTransferRepository {
  constructor(
    @InjectRepository(BankTransferEntity)
    private readonly repo: Repository<BankTransferEntity>,
  ) {}

async create(transfer: BankTransfer): Promise<void> {
  const entity = this.repo.create({
    id: transfer.id,
    company: { id: transfer.companyId } as any, 
    debitAccount: transfer.debitAccount,
    creditAccount: transfer.creditAccount,
    amount: transfer.amount,
    movementDate: transfer.movementDate,
  });
  await this.repo.save(entity);
}

async findByCompany(companyId: string): Promise<BankTransfer[]> {
  try
  {const ents = await this.repo.find({
    where: { company: { id: companyId } },
    relations: ['company'],
  });
  return ents.map(e => new BankTransfer(e.id, e.company.id, e.debitAccount, e.creditAccount, e.amount, e.movementDate));
} catch (error) {
  console.error(error);
  throw new Error(`Error fetching bank transfers for company ${companyId}`);
}
  }
} 
