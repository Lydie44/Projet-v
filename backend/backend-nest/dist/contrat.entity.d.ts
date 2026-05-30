import { Employe } from './employe.entity';
export declare class Contrat {
    id_contrat: number;
    date_db: Date;
    date_finf: Date;
    typecontrat: string;
    employe: Employe;
}
