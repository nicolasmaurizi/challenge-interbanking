import { Company } from '../entities/Company';

export interface CompanyRepository {
  create(company: Company): Promise<void>;
  findTransferredSince(date: Date): Promise<Company[]>;
  findCreatedSince(date: Date): Promise<Company[]>;
  updateLastTransferAt(companyId: string, date: Date): Promise<void>;
  findById(id: string): Promise<Company | null>;
}