import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Employe } from './employe.entity';
import { EmployeService } from './employe.service';
import { EmployeController } from './employe.controller';

@Module({
    imports: [TypeOrmModule.forFeature([Employe])],
    providers: [EmployeService],
    controllers: [EmployeController],
})
export class EmployeModule {}