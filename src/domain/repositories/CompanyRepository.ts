import { Company } from '../entities/Company';

export interface CompanyRepository {
  create(company: Company): Promise<void>;
  findTransferredSince(date: Date): Promise<Company[]>;
  findCreatedSince(date: Date): Promise<Company[]>;
}