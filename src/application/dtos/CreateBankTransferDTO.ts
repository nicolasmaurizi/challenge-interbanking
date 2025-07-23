import { IsUUID, IsString, IsNumber, IsDate } from "class-validator";
import { Type } from "class-transformer";

export class CreateBankTransferDTO {
	@IsUUID() companyId!: string;
	@IsString() debitAccount!: string;
	@IsString() creditAccount!: string;
	@IsNumber() amount!: number;
	@IsString() movementDate!: string;
}
