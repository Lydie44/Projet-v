import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Employe } from './employe.entity';
@Injectable()
export class EmployeService {
    constructor(
        @InjectRepository(Employe)
        private readonly repo: Repository<Employe>,
    ) {}
    async findAll(): Promise<Employe[]> {
        return this.repo.find();
    }

    async create(createEmployeDto: Partial<Employe>): Promise<Employe> {
        const employe = this.repo.create(createEmployeDto as any);
        return await this.repo.save(employe);
    }
}