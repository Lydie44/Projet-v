import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import {Structure} from './structure.entity';

@Entity()
export class Employe {
  @PrimaryGeneratedColumn()
    id: number=0;

  @Column({length:20})
    nom: string='';

  @Column({length:20})
  prenom: string='';
  @Column()
  date_naiss !: Date;
  @Column()  
  telephone: string='';
}