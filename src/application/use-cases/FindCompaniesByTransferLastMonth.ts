import { Inject } from '@nestjs/common';
import { CompanyRepository } from '../../domain/repositories/CompanyRepository';
import { Company } from '../../domain/entities/Company';

export class FindCompaniesByTransferLastMonth {
  constructor(
    @Inject('CompanyRepository')
    private readonly repo: CompanyRepository,
  ) {}

  async execute(): Promise<Company[]> {
    const now = new Date();
    const lastMonth = new Date(now.getFullYear(), now.getMonth() - 1, now.getDate());
    return this.repo.findTransferredSince(lastMonth);
  }
}