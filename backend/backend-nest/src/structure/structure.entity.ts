import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import {Employe} from './employe.entity';

@Entity()
export class Structure {
  @PrimaryGeneratedColumn()
    code : number=0;

  @Column({length:20})
    abreviaion : string='';

  @Column({length:20})
  structuremerecode : string='';

  @OneToMany(() => Employe, (employe) => Structure)
  Employe !: Employe; 

}