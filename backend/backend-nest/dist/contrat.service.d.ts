import { Repository } from 'typeorm';
import { Contrat } from './contrat.entity';
export declare class ContratService {
    private contratRepository;
    constructor(contratRepository: Repository<Contrat>);
    findAll(): Promise<Contrat[]>;
    create(createContratDto: Partial<Contrat>): Promise<Contrat>;
}
