import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { LecturaDetalleService } from './lectura_detalle.service';
import { CreateLecturaDetalleDto } from './dto/create-lectura_detalle.dto';
import { UpdateLecturaDetalleDto } from './dto/update-lectura_detalle.dto';

@Controller('lectura-detalle')
export class LecturaDetalleController {
  constructor(private readonly lecturaDetalleService: LecturaDetalleService) {}

  @Post()
  create(@Body() createLecturaDetalleDto: CreateLecturaDetalleDto) {
    return this.lecturaDetalleService.create(createLecturaDetalleDto);
  }

  @Get()
  findAll() {
    return this.lecturaDetalleService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.lecturaDetalleService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateLecturaDetalleDto: UpdateLecturaDetalleDto) {
    return this.lecturaDetalleService.update(+id, updateLecturaDetalleDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.lecturaDetalleService.remove(+id);
  }
}
