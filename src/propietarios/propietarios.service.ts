import { BadRequestException, Injectable } from '@nestjs/common';
import { CreatePropietarioDto } from './dto/create-propietario.dto';
import { UpdatePropietarioDto } from './dto/update-propietario.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Propietario } from './entities/propietario.entity';
import { Repository } from 'typeorm';

@Injectable()
export class PropietariosService {

  constructor(
    @InjectRepository(Propietario)
    private readonly propietarioRepository: Repository<Propietario>,
  ){}

  async create(createPropietarioDto: CreatePropietarioDto) {
    const existNumeroIdentificacion = await this.propietarioRepository.exists({
      where: {
        numero_identificacion: createPropietarioDto.numero_identificacion
      }
    });

    const existClaveCatastral = await this.propietarioRepository.exists({
      where: {
        clave_catastral: createPropietarioDto.clave_catastral
      }
    })

    if(existNumeroIdentificacion) {
      throw new BadRequestException(`El número de identificación ${createPropietarioDto.numero_identificacion} ya se encuentra registrado`);
    }

    if(existClaveCatastral) {
      throw new BadRequestException(`La clave catastral ${createPropietarioDto.clave_catastral} ya se encuentra registrada`);
    }

    const propietario = await this.propietarioRepository.save(createPropietarioDto);
    return {
      message: "Propietario registrado correctamente",
      data: propietario
    }
  }

  findAll() {
    return this.propietarioRepository.find();
  }

  async findOne(id: string) {
    const propietario = await this.propietarioRepository.findOneBy({id});

    if(!propietario) {
      throw new BadRequestException(`El propietario con id ${id} no se encuentra registrado`);
    }

    return propietario;
  }

  async update(id: string, updatePropietarioDto: UpdatePropietarioDto) {
    const propietario = await this.findOne(id);
    Object.assign(propietario, updatePropietarioDto);
    const propietarioEdit = await this.propietarioRepository.save(propietario);
    
    return {
      message: "Propietario actualizado correctamente",
      data: propietarioEdit
    }
  }

  async remove(id: string) {
    const propietario = await this.findOne(id);
    await this.propietarioRepository.remove(propietario);
    return {
      message: "Propietario eliminado correctamente"
    }
  }
}
