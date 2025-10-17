import { Module } from '@nestjs/common';
import { LecturaDetalleService } from './lectura_detalle.service';
import { LecturaDetalleController } from './lectura_detalle.controller';

@Module({
  controllers: [LecturaDetalleController],
  providers: [LecturaDetalleService],
})
export class LecturaDetalleModule {}
