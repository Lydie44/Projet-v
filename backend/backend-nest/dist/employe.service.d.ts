import { Repository } from 'typeorm';
import { Employe } from './employe.entity';
export declare class EmployeService {
    private readonly repo;
    constructor(repo: Repository<Employe>);
    findAll(): Promise<Employe[]>;
    create(createEmployeDto: Partial<Employe>): Promise<Employe>;
}
