import { Controller, Get, Post, Body } from '@nestjs/common';
import { StructureService } from './structure.service';
import { Structure } from './structure.entity';

@Controller('structures')
export class StructureController {
	constructor(private readonly service: StructureService) {}

	@Get()
	findAll(): Promise<Structure[]> {
		return this.service.findAll();
	}

	@Post()
	create(@Body() body: { abreviation: string; structuremerecode: string }) {
		return this.service.create(body);
	}
}
