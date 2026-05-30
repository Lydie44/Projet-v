import { Controller, Get, Post, Body } from '@nestjs/common';
import { ContratService} from './contrat.service';
import { Contrat } from './contrat.entity';

@Controller('employe')
export class ContratController {
    constructor(private readonly service: ContratService) {}

    @Get()
    findAll(): Promise<Contrat[]> {
        return this.service.findAll();
    }

    @Post()
    create(@Body() body: { date_db: Date; date_finf: Date; typecontrat: string }) {
        return this.service.create(body);
    }
}
