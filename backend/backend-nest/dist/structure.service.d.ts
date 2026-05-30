import { Repository } from 'typeorm';
import { Structure } from './structure.entity';
export declare class StructureService {
    private readonly repo;
    constructor(repo: Repository<Structure>);
    findAll(): Promise<Structure[]>;
    create(data: Partial<Structure>): Promise<Structure>;
}
