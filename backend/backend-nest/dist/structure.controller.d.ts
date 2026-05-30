import { StructureService } from './structure.service';
import { Structure } from './structure.entity';
export declare class StructureController {
    private readonly service;
    constructor(service: StructureService);
    findAll(): Promise<Structure[]>;
    create(body: {
        abreviation: string;
        structuremerecode: string;
    }): Promise<Structure>;
}
