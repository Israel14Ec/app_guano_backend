import { Controller, Get, Post, Body, Patch, Param, Delete, Query } from '@nestjs/common';
import { RutaDesignadaService } from './ruta_designada.service';
import { CreateRutaDesignadaDto } from './dto/create-ruta_designada.dto';
import { UpdateRutaDesignadaDto } from './dto/update-ruta_designada.dto';
import { FindAllRutaDesignadaDto } from './dto/find-all-ruta_designada.dto';

@Controller('api/v1/ruta-designada')
export class RutaDesignadaController {
  constructor(private readonly rutaDesignadaService: RutaDesignadaService) {}

  @Post()
  create(@Body() createRutaDesignadaDto: CreateRutaDesignadaDto) {
    return this.rutaDesignadaService.create(createRutaDesignadaDto);
  }

  @Get()
  findAll(@Query() findAllRutaDesinada : FindAllRutaDesignadaDto) {
    let { id_user, limit, page } = findAllRutaDesinada;
    return this.rutaDesignadaService.findAll({id_user, limit, page});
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

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.rutaDesignadaService.remove(id);
  }
}
