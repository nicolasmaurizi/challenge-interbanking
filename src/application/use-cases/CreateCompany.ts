import { Inject } from '@nestjs/common';
import { CompanyRepository } from '../../domain/repositories/CompanyRepository';
import { CreateCompanyDTO } from '../dtos/CreateCompanyDTO';
import { Company } from '../../domain/entities/Company';
import { v4 as uuid } from 'uuid';

export class CreateCompany {
  constructor(
    @Inject('CompanyRepository')
    private readonly repo: CompanyRepository,
  ) {}

  async execute(dto: CreateCompanyDTO) {
    const company = new Company(
      uuid(),
      dto.name,
      dto.cuit,
      dto.type,
      new Date(),
      dto.lastTransferAt,
    );
    await this.repo.create(company);
  }
}