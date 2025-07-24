import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { CompanyEntity } from "../entities/CompanyEntity";
import { Company } from "../../../domain/entities/Company";
import { CompanyRepository } from "../../../domain/repositories/CompanyRepository";
import { MoreThanOrEqual } from "typeorm";

/**
 * Implementación de repositorio de empresas usando TypeORM.
 */
@Injectable()
export class TypeORMCompanyRepository implements CompanyRepository {
	/**
	 * @param repo Repositorio TypeORM de la entidad CompanyEntity
	 */
	constructor(
		@InjectRepository(CompanyEntity)
		private readonly repo: Repository<CompanyEntity>
	) {}

	/**
	 * Guarda una empresa en la base de datos.
	 * @param company Empresa a guardar
	 * @returns Promise<void>
	 */
	async create(company: Company): Promise<void> {
		try {
			const entity = this.repo.create({
				id: company.id,
				name: company.name,
				cuit: company.cuit,
				type: company.type,
				createdAt: company.createdAt,
				lastTransferAt: company.lastTransferAt,
			});
			await this.repo.save(entity);
		} catch (error) {
			if (
				typeof error === "object" &&
				error !== null &&
				"code" in error &&
				(error as any).code === "23505"
			) {
				// Violación de restricción única
				throw new Error("Company already exists");
			}
			throw error;
		}
	}

	/**
	 * Busca una empresa por su ID.
	 * @param id ID de la empresa
	 * @returns Empresa encontrada o null
	 */
	async findById(id: string): Promise<Company | null> {
		const entity = await this.repo.findOne({ where: { id } });
		if (!entity) return null;
		return new Company(
			entity.id,
			entity.name,
			entity.cuit,
			entity.type,
			entity.createdAt,
			entity.lastTransferAt
		);
	}
	/**
	 * Busca empresas que realizaron transferencias desde una fecha dada.
	 * @param date Fecha de inicio
	 * @returns Array de empresas
	 */
	async findTransferredSince(date: Date): Promise<Company[]> {
		const ents = await this.repo.find({
			where: { lastTransferAt: MoreThanOrEqual(date) },
		});
		return ents.map(
			(e) =>
				new Company(e.id, e.name, e.cuit, e.type, e.createdAt, e.lastTransferAt)
		);
	}
	/**
	 * Busca empresas creadas desde una fecha dada.
	 * @param date Fecha de inicio
	 * @returns Array de empresas
	 */
	async findCreatedSince(date: Date): Promise<Company[]> {
		const ents = await this.repo.find({
			where: { createdAt: MoreThanOrEqual(date) },
		});
		return ents.map(
			(e) =>
				new Company(e.id, e.name, e.cuit, e.type, e.createdAt, e.lastTransferAt)
		);
	}

	/**
	 * Actualiza la fecha de la última transferencia de una empresa.
	 * @param id ID de la empresa
	 * @param date Fecha de la última transferencia
	 * @returns Promise<void>
	 */
	async updateLastTransferAt(id: string, date: Date): Promise<void> {
		await this.repo.update(id, { lastTransferAt: date });
	}
}
