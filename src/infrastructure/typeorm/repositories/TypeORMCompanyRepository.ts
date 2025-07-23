import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Company } from "../../../domain/entities/Company";
import { CompanyEntity } from "../entities/CompanyEntity";
import { CompanyRepository } from "../../../domain/repositories/CompanyRepository";
import { MoreThanOrEqual } from "typeorm";

@Injectable()
export class TypeORMCompanyRepository implements CompanyRepository {
	constructor(
		@InjectRepository(CompanyEntity)
		private readonly repo: Repository<CompanyEntity>
	) {}

	async create(company: Company): Promise<void> {
		await this.repo.save({ ...company });
	}

	async findTransferredSince(date: Date): Promise<Company[]> {
		const ents = await this.repo.find({
			where: { lastTransferAt: MoreThanOrEqual(date) },
		});
		return ents.map(
			(e) =>
				new Company(e.id, e.name, e.cuit, e.type, e.createdAt, e.lastTransferAt)
		);
	}

	async findCreatedSince(date: Date): Promise<Company[]> {
		const ents = await this.repo.find({
			where: { createdAt: MoreThanOrEqual(date) },
		});
		return ents.map(
			(e) =>
				new Company(e.id, e.name, e.cuit, e.type, e.createdAt, e.lastTransferAt)
		);
	}

	async updateLastTransferAt(companyId: string, date: Date): Promise<void> {
		await this.repo.update(companyId, { lastTransferAt: date });
	}

	async findById(id: string): Promise<CompanyEntity | null> {
		return await this.repo.findOne({ where: { id } });
	}
}
