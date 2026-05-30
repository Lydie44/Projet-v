import { EmployeService } from './employe.service';
import { Employe } from './employe.entity';
export declare class EmployeController {
    private readonly service;
    constructor(service: EmployeService);
    findAll(): Promise<Employe[]>;
    create(body: {
        nom: string;
        prenom: string;
        date_naiss: Date;
        telephone: string;
    }): Promise<Employe>;
}
