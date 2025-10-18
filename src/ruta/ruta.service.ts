import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateRutaDto } from './dto/create-ruta.dto';
import { UpdateRutaDto } from './dto/update-ruta.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Ruta } from './entities/ruta.entity';
import { Repository } from 'typeorm';

@Injectable()
export class RutaService {
  constructor(
    @InjectRepository(Ruta)
    private readonly rutaRepository: Repository<Ruta>,
  ) {}

  async create(createRutaDto: CreateRutaDto) {
    //Obtiene la última ruta creada
    const ruta = await this.rutaRepository.find({
      order: { createdAt: 'DESC' },
      take: 1,
    });

    let numero_ruta = 1;

    if (ruta.length) {
      const rutaEncontrada = ruta[0];
      numero_ruta = rutaEncontrada.numero_ruta + 1;
    }

    //Asigna el número de ruta
    const nuevaRuta = await this.rutaRepository.save({
      ...createRutaDto,
      numero_ruta,
    });

    return {
      messsage: 'Ruta creada correctamente',
      data: nuevaRuta,
    };
  }

  findAll() {
    return this.rutaRepository.find();
  }

  async findOne(id: string) {
    const ruta = await this.rutaRepository.findOneBy({ id });
    if (!ruta) {
      throw new NotFoundException('Ruta no encontrada');
    }

    return ruta;
  }

  async update(id: string, updateRutaDto: UpdateRutaDto) {
    const ruta = await this.findOne(id);
    ruta.sector = updateRutaDto.sector;
    const rutaUpdate = await this.rutaRepository.save(ruta);

    return {
      message: 'Ruta actualizada correctamente',
      data: rutaUpdate,
    };
  }

  async remove(id: string) {
    const ruta = await this.findOne(id);
    await this.rutaRepository.remove(ruta);

    return {
      message: 'Ruta eliminada correctamente',
    };
  }
}
