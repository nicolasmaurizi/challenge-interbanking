import { BankTransfer } from '../entities/BankTransfer';

export interface BankTransferRepository {
  create(transfer: BankTransfer): Promise<void>;
  findByCompany(companyId: string): Promise<BankTransfer[]>;
}