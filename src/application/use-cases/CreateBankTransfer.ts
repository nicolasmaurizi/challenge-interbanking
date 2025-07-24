import { Inject } from "@nestjs/common";
import { BankTransferRepository } from "../../domain/repositories/BankTransferRepository";
import { CreateBankTransferDTO } from "../dtos/CreateBankTransferDTO";
import { BankTransfer } from "../../domain/entities/BankTransfer";
import { CompanyRepository } from "../../domain/repositories/CompanyRepository";
import { v4 as uuid } from "uuid";

/**
 * Caso de uso para registrar una transferencia bancaria.
 */
export class CreateBankTransfer {
  /**
   * @param repo Repositorio de transferencias bancarias inyectado
   * @param companyRepo Repositorio de empresas inyectado
   */
  constructor(
    @Inject("BankTransferRepository")
    private readonly repo: BankTransferRepository,

    @Inject("CompanyRepository")
    private readonly companyRepo: CompanyRepository
  ) {}

  /**
   * Ejecuta el registro de una transferencia bancaria.
   * @param dto Datos de la transferencia
   * @throws Error si la empresa no existe
   * @returns Promise<void>
   */
  async execute(dto: CreateBankTransferDTO): Promise<void> {
    const movementDate = new Date(dto.movementDate);

    const company = await this.companyRepo.findById(dto.companyId);
    if (!company) {
      throw new Error("Company not found");
    }

    const transfer = new BankTransfer(
      uuid(),
      dto.companyId,
      dto.debitAccount,
      dto.creditAccount,
      dto.amount,
      movementDate
    );

    await this.repo.create(transfer);
    // update: lastTransferAt en Company
    await this.companyRepo.updateLastTransferAt(dto.companyId, movementDate);
  }
}