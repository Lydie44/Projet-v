import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Structure } from './structure.entity';
import { StructureService } from './structure.service';
import { StructureController } from './structure.controller';

@Module({
	imports: [TypeOrmModule.forFeature([Structure])],
	providers: [StructureService],
	controllers: [StructureController],
})
export class StructureModule {}
