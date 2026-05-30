import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Contrat } from './contrat.entity';

@Injectable()
export class ContratService {
  constructor(
    @InjectRepository(Contrat)
    private contratRepository: Repository<Contrat>,
  ) {}
  async findAll(): Promise<Contrat[]> {
    return this.contratRepository.find();
  }

  async create(createContratDto: Partial<Contrat>): Promise<Contrat> {
    const contrat = this.contratRepository.create(createContratDto as any);
    const saved = await this.contratRepository.save(contrat);
    return contrat; 
    
  }
}