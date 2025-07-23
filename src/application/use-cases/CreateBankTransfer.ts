import { Inject } from '@nestjs/common';
import { BankTransferRepository } from '../../domain/repositories/BankTransferRepository';
import { CreateBankTransferDTO } from '../dtos/CreateBankTransferDTO';
import { BankTransfer } from '../../domain/entities/BankTransfer';
import { v4 as uuid } from 'uuid';

export class CreateBankTransfer {
  constructor(
    @Inject('BankTransferRepository')
    private readonly repo: BankTransferRepository,
  ) {}

  async execute(dto: CreateBankTransferDTO): Promise<void> {
    const transfer = new BankTransfer(
      uuid(),
      dto.companyId,
      dto.debitAccount,
      dto.creditAccount,
      dto.amount,
      new Date(dto.movementDate)
    );
    await this.repo.create(transfer);
  }
}