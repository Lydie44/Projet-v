import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Structure } from './structure.entity';

@Injectable()
export class StructureService {
	constructor(
		@InjectRepository(Structure)
		private readonly repo: Repository<Structure>,
	) {}

	findAll(): Promise<Structure[]> {
		return this.repo.find();
	}

	create(data: Partial<Structure>): Promise<Structure> {
		const entity = this.repo.create(data);
		return this.repo.save(entity);
	}
}
