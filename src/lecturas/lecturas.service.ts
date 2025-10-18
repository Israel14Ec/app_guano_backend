import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { RutaDesignadaService } from 'src/ruta_designada/ruta_designada.service';
import { Repository } from 'typeorm';
import { CreateLecturaDto } from './dto/create-lectura.dto';
import { UpdateLecturaDto } from './dto/update-lectura.dto';
import { Lectura } from './entities/lectura.entity';

@Injectable()
export class LecturasService {

  constructor(
    @InjectRepository(Lectura)
    private readonly lecturaRepository: Repository<Lectura>,
    private readonly rutaDesignadaService: RutaDesignadaService
  ) { }

  async create(createLecturaDto: CreateLecturaDto) {

    const rutaDesignada = await this.rutaDesignadaService.findOne(createLecturaDto.id_ruta_designada)
    const promedio_consumo = await this.findTop3ByRutaDesignada(rutaDesignada.id)

    const lectura = await this.lecturaRepository.save({
      ...createLecturaDto,
      consumo: (+createLecturaDto.lectura_actual) - (+createLecturaDto.lectura_inicial),
      rutaDesignada,
      promedio_consumo,
    })

    return {
      message: "Lectura creada correctamente",
      data: lectura
    }

  }

  async findAll() {
    return this.lecturaRepository.find();
  }

  async findTop3ByRutaDesignada(idRuta: string): Promise<number> {

    const lecturas = await this.lecturaRepository.find({
      where: {
        rutaDesignada: {
          id: idRuta
        }
      },
      order: {
        createdAt: "DESC"
      },
      take: 3
    })

    const numero = lecturas.reduce((acc, valor) => acc + valor.consumo, 0)

    return numero / 3
  }

  async findOne(id: string) {
    const lectura = await this.lecturaRepository.findOne({
      where: {
        id
      },

    })

    if (!lectura) {
      throw new NotFoundException("Lectura no encontrada")
    }

    return lectura
  }


  //Obtener la última lectura en base a la lectura designada
  async getUltimaLecturaData(idRuta: string) {
    const ultimaLectura = await this.lecturaRepository.findOne({
      where: {
        rutaDesignada: {
          ruta: {
            id: idRuta
          }
        }
      },
      relations: {
        rutaDesignada: {
          ruta: true,
          propietario: true,
          user: true
        },
        lecturaDetalle: true
      }
    })
    return ultimaLectura
  }

  async update(id: string, updateLecturaDto: UpdateLecturaDto) {
    const lectura = await this.findOne(id)
    Object.assign(lectura, updateLecturaDto)

    const newLectura = await this.lecturaRepository.save(lectura)

    return {
      data: newLectura,
      message: "Lectura actualizada correctamente"
    }
  }

  async remove(id: string) {
    const lectura = await this.findOne(id)

    await this.lecturaRepository.remove(lectura)

    return {
      message: "Lectura elimada correctamente"
    }
  }
}
