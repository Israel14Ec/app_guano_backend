import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { CreateLecturaDetalleDto } from './dto/create-lectura_detalle.dto';
import { UpdateLecturaDetalleDto } from './dto/update-lectura_detalle.dto';
import { LecturaDetalle } from './entities/lectura_detalle.entity';
import { DeepPartial, Repository } from 'typeorm';
import { LecturasService } from 'src/lecturas/lecturas.service';
import { RutaDesignadaService } from 'src/ruta_designada/ruta_designada.service';
import { EstadoRuta } from 'src/ruta_designada/entities/ruta_designada.entity';
import { SimpleCreateLecturaDetalleDto } from './dto/simple-create-lectura-detalle';

@Injectable()
export class LecturaDetalleService {
  constructor(
    @InjectRepository(LecturaDetalle)
    private readonly detalleRepository: Repository<LecturaDetalle>,
    private readonly lecturaService: LecturasService,
    private readonly rutaDesignadService: RutaDesignadaService,
  ) {}

  async createDetalle(createLecturaDetalleDto: CreateLecturaDetalleDto) {
    const { data } = await this.lecturaService.create({
      ...createLecturaDetalleDto,
    });

    const variacionConsumo = data.consumo - data.lectura_inicial;

    //Guardar detalle
    const detalle = await this.detalleRepository.save({
      ...createLecturaDetalleDto,
      variacion_consumo: variacionConsumo,
      rango_consumo: 4,
      lectura: data,
    });

    //Cambiar de estado
    await this.rutaDesignadService.changeEstadoRuta(
      createLecturaDetalleDto.id_ruta_designada,
      EstadoRuta.COMPLETO,
    );

    return {
      message: 'Se registro la lectura del detalle',
      data: detalle,
    };
  }

  async createSimple(simpleCreateLecturaDto : SimpleCreateLecturaDetalleDto) {
    const { idRuta, idRutaDesignada, lecturaActual, observacion, fecha_lectura  } = simpleCreateLecturaDto
  
    const lecturaAnterior = await this.lecturaService.getUltimaLecturaData(idRuta);
    const rutaDesignada = await this.rutaDesignadService.findOne(idRutaDesignada);

    if(!lecturaAnterior) return
  
    const { data } = await this.lecturaService.create({
      lectura_inicial: lecturaAnterior.lectura_inicial,
      lectura_actual: +lecturaActual,
      orden_lectura: lecturaAnterior.orden_lectura,
      numero_cuenta: lecturaAnterior.numero_cuenta,
      clave_catastral: lecturaAnterior.clave_catastral,
      propietario: lecturaAnterior.propietario,
      identificacion: lecturaAnterior.identificacion,
      numero_medidor: lecturaAnterior.numero_medidor,
      id_ruta_designada: rutaDesignada.id,
    });

    const variacionConsumo = lecturaAnterior.consumo - lecturaAnterior.lectura_inicial;

    //Guardar detalle
    const detalle = await this.detalleRepository.save({
      observacion,
      direccion: rutaDesignada.propietario.direccion,
      ruta: rutaDesignada.ruta.numero_ruta,
      clave_catastral: rutaDesignada.propietario.clave_catastral,
      fecha_lectura: fecha_lectura,
      variacion_consumo: variacionConsumo,
      rango_consumo: 4,
      lectura: data,

    });

    //Cambiar de estado
    await this.rutaDesignadService.changeEstadoRuta(idRutaDesignada,EstadoRuta.COMPLETO);

    return {
      message: 'Se registro la lectura y su detalle',
      data: detalle,
    };
  }

  //FindAllByIdRuta
  findAll(idRuta: string) {
    return this.detalleRepository.find({
      where: {
        lectura: {
          rutaDesignada: {
            id: idRuta,
          },
        },
      },
    });
  }

  async findOne(id: string) {
    const lectura = await this.detalleRepository.findOne({
      where: {
        id,
      },
      relations: {
        lectura: {
          rutaDesignada: {
            user: true,
            ruta: true,
            propietario: true,
          },
        },
      },
    });

    if (!lectura) {
      throw new NotFoundException(`Lectura con el id ${id} no encontrada`);
    }

    return lectura;
  }

  async update(id: string, updateLecturaDetalleDto: UpdateLecturaDetalleDto) {
    const detalle = await this.findOne(id);
    Object.assign(detalle, updateLecturaDetalleDto);

    const nuevoDetalle = await this.detalleRepository.save(detalle);
    return {
      message: 'Detalle actualizado correctamente',
      data: nuevoDetalle,
    };
  }

  async remove(id: string) {
    const detalle = await this.findOne(id);
    await this.detalleRepository.remove(detalle);
    return {
      message: 'Detalle eliminado correctamente',
    };
  }
}
