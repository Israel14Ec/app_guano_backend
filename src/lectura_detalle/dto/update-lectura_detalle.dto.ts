import { PartialType } from '@nestjs/mapped-types';
import { CreateLecturaDetalleDto } from './create-lectura_detalle.dto';

export class UpdateLecturaDetalleDto extends PartialType(CreateLecturaDetalleDto) {}
