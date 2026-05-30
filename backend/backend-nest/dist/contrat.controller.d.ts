import { ContratService } from './contrat.service';
import { Contrat } from './contrat.entity';
export declare class ContratController {
    private readonly service;
    constructor(service: ContratService);
    findAll(): Promise<Contrat[]>;
    create(body: {
        date_db: Date;
        date_finf: Date;
        typecontrat: string;
    }): Promise<Contrat>;
}
