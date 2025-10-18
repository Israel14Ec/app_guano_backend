import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RutaDesignadaModule } from 'src/ruta_designada/ruta_designada.module';
import { Lectura } from './entities/lectura.entity';
import { LecturasController } from './lecturas.controller';
import { LecturasService } from './lecturas.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([Lectura]),
    RutaDesignadaModule
  ],
  controllers: [LecturasController],
  providers: [LecturasService],
  exports: [
    LecturasService
  ]
})
export class LecturasModule {}
