import { PartialType } from '@nestjs/mapped-types';
import { CreateRutaDesignadaDto } from './create-ruta_designada.dto';

export class UpdateRutaDesignadaDto extends PartialType(CreateRutaDesignadaDto) {}
