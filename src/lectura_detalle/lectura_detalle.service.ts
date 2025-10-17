import { Injectable } from '@nestjs/common';
import { CreateLecturaDetalleDto } from './dto/create-lectura_detalle.dto';
import { UpdateLecturaDetalleDto } from './dto/update-lectura_detalle.dto';

@Injectable()
export class LecturaDetalleService {
  create(createLecturaDetalleDto: CreateLecturaDetalleDto) {
    return 'This action adds a new lecturaDetalle';
  }

  findAll() {
    return `This action returns all lecturaDetalle`;
  }

  findOne(id: number) {
    return `This action returns a #${id} lecturaDetalle`;
  }

  update(id: number, updateLecturaDetalleDto: UpdateLecturaDetalleDto) {
    return `This action updates a #${id} lecturaDetalle`;
  }

  remove(id: number) {
    return `This action removes a #${id} lecturaDetalle`;
  }
}
