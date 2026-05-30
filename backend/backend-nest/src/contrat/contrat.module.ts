import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Contrat } from './contrat.entity';
import { ContratService } from './contrat.service';
import { ContratController } from './contrat.controller';
import { ContratService } from './contrat.service';

@Module({
    imports: [TypeOrmModule.forFeature([Contrat])],
    providers: [ContratService],
    controllers: [ContratController],
})
export class ContratModule {}