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
    await this.repo.save({ ...transfer });
  }

  async findByCompany(companyId: string): Promise<BankTransfer[]> {
    const ents = await this.repo.find({ where: { companyId } });
    return ents.map(e => new BankTransfer(e.id, e.companyId, e.debitAccount, e.creditAccount, e.amount, e.movementDate));
  }
}
