import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LecturasModule } from 'src/lecturas/lecturas.module';
import { LecturaDetalle } from './entities/lectura_detalle.entity';
import { LecturaDetalleController } from './lectura_detalle.controller';
import { LecturaDetalleService } from './lectura_detalle.service';
import { RutaDesignadaModule } from 'src/ruta_designada/ruta_designada.module';

@Module({
  imports: [
    TypeOrmModule.forFeature([LecturaDetalle]),
    LecturasModule,
    RutaDesignadaModule,
    LecturasModule
  ],
  controllers: [LecturaDetalleController],
  providers: [LecturaDetalleService],
})
export class LecturaDetalleModule {}
