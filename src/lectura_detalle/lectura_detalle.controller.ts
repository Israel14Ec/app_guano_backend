import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { LecturaDetalleService } from './lectura_detalle.service';
import { CreateLecturaDetalleDto } from './dto/create-lectura_detalle.dto';
import { UpdateLecturaDetalleDto } from './dto/update-lectura_detalle.dto';
import { SimpleCreateLecturaDetalleDto } from './dto/simple-create-lectura-detalle';

@Controller('api/v1/lectura-detalle')
export class LecturaDetalleController {
  constructor(private readonly lecturaDetalleService: LecturaDetalleService) {}

  @Post()
  create(@Body() createLecturaDetalleDto: CreateLecturaDetalleDto) {
    return this.lecturaDetalleService.createDetalle(createLecturaDetalleDto);
  }

  @Post('simple')
  createSimple(@Body() simpleCreate: SimpleCreateLecturaDetalleDto) {
    return this.lecturaDetalleService.createSimple(simpleCreate);
  }

  @Get("by-ruta-designada/:id")
  findAll(@Param('id') id: string ) {
    return this.lecturaDetalleService.findAll(id);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.lecturaDetalleService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateLecturaDetalleDto: UpdateLecturaDetalleDto) {
    return this.lecturaDetalleService.update(id, updateLecturaDetalleDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.lecturaDetalleService.remove(id);
  }
}
