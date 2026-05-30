import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StructureModule } from './structure.module';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: 'localhost',
      port: 5432,
      username: 'postgres',
      password: '2222',
      database: 'db_RH',
      autoLoadEntities: true,
      synchronize: true,
    }),
    StructureModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
