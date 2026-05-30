import { Controller, Get, Post, Body } from '@nestjs/common';
import { EmployeService } from './employe.service';
import { Employe } from './employe.entity';

@Controller('employe')
export class EmployeController {
    constructor(private readonly service: EmployeService) {}

    @Get()
    findAll(): Promise<Employe[]> {
        return this.service.findAll();
    }

    @Post()
    create(@Body() body: { nom: string; prenom: string; date_naiss: Date; telephone: string }) {
        return this.service.create(body);

    }
    
} 
