import { Entity, PrimaryGeneratedColumn, Column, ManyToOne } from 'typeorm';
import { Employe } from './employe.entity';

@Entity('contrat')
export class Contrat {
  @PrimaryGeneratedColumn()
  id_contrat!: number;

  @Column()
  date_db!: Date;

  @Column()
  date_finf!: Date;

  @Column()
  typecontrat!: string;

  @ManyToOne(() => Employe, (employe) =>Contrat)
  employe!: Employe;
}