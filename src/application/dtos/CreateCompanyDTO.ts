import { IsString, IsEnum, IsOptional } from 'class-validator';
import { CompanyType } from '../../domain/value-objects/CompanyType';

export class CreateCompanyDTO {
  @IsString() name!: string;
  @IsString() cuit!: string;
  @IsEnum(CompanyType) type!: CompanyType;
  @IsOptional() lastTransferAt?: Date;
}