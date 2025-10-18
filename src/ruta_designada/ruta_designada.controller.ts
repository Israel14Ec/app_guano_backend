import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { RutaDesignadaService } from './ruta_designada.service';
import { CreateRutaDesignadaDto } from './dto/create-ruta_designada.dto';
import { UpdateRutaDesignadaDto } from './dto/update-ruta_designada.dto';
import { FindAllRutaDesignadaDto } from './dto/find-all-ruta_designada.dto';
import { EstadoRuta } from './entities/ruta_designada.entity';

@Controller('api/v1/ruta-designada')
export class RutaDesignadaController {
  constructor(private readonly rutaDesignadaService: RutaDesignadaService) {}

  @Post()
  create(@Body() createRutaDesignadaDto: CreateRutaDesignadaDto) {
    return this.rutaDesignadaService.create(createRutaDesignadaDto);
  }

  @Get()
  findAll(@Query() findAllRutaDesinada : FindAllRutaDesignadaDto) {
    return this.rutaDesignadaService.findAll(findAllRutaDesinada);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    console.log()
    return this.rutaDesignadaService.findOne(id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateRutaDesignadaDto: UpdateRutaDesignadaDto) {
    return this.rutaDesignadaService.update(id, updateRutaDesignadaDto);
  }

  @Patch('change-estado/:id')
  changeEstado(@Param('id') id: string, @Body("estado") estado: EstadoRuta) {
    estado = estado ? estado : EstadoRuta.COMPLETO
    return this.rutaDesignadaService.changeEstadoRuta(id, estado);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.rutaDesignadaService.remove(id);
  }
}
