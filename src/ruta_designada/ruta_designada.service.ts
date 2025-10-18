import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateRutaDesignadaDto } from './dto/create-ruta_designada.dto';
import { UpdateRutaDesignadaDto } from './dto/update-ruta_designada.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { EstadoRuta, RutaDesignada } from './entities/ruta_designada.entity';
import { Repository } from 'typeorm';
import { UsersService } from 'src/users/users.service';
import { RutaService } from 'src/ruta/ruta.service';
import { PropietariosService } from 'src/propietarios/propietarios.service';
import { FindAllRutaDesignadaDto } from './dto/find-all-ruta_designada.dto';
import { paginate } from 'nestjs-typeorm-paginate';

@Injectable()
export class RutaDesignadaService {

  constructor(
    @InjectRepository(RutaDesignada)
    private readonly rutaDesignadaRepository: Repository<RutaDesignada>,
    private readonly userService : UsersService,
    private readonly rutaService : RutaService,
    private readonly propietariosService : PropietariosService
  ){}

  async create(createRutaDesignadaDto: CreateRutaDesignadaDto) {
    //válidar que se manden uuids válidos
    const user = await this.userService.findOne(createRutaDesignadaDto.id_user);
    const ruta = await this.rutaService.findOne(createRutaDesignadaDto.id_ruta);
    const propietario = await this.propietariosService.findOne(createRutaDesignadaDto.id_propietario);

    const nuevaRutaDesignada = this.rutaDesignadaRepository.save({
      ...createRutaDesignadaDto,
      user: user,
      ruta: ruta,
      propietario: propietario,
      lectura: +createRutaDesignadaDto.lectura
    })

    return nuevaRutaDesignada;
  }

  //FindAll con relaciones en base al id_user y fecha
  async findAll({id_user, limit, page, fecha, estado, id_ruta } : FindAllRutaDesignadaDto) {

    const limitValor = limit ? +limit : 10;
    const pageValor = page ? +page : 1;

    const queryBuilder = this.rutaDesignadaRepository.
      createQueryBuilder('rutaDesignada')
      .innerJoin('rutaDesignada.user', 'user')
      .where(`user.id = :id_user`, {id_user})
      .andWhere(`rutaDesignada.fecha = :fecha`, {fecha})
      .andWhere(`rutaDesignada.id_ruta = :id_ruta`, {id_ruta})

      if(estado) {
        queryBuilder.andWhere(`rutaDesignada.estado = :estado`, {estado})
      }

    queryBuilder.orderBy('rutaDesignada.createdAt', 'DESC')
    return paginate<RutaDesignada>(queryBuilder, {limit: limitValor, page: pageValor});
  }

  async findOne(id: string) {
    const rutaDesignada = await this.rutaDesignadaRepository.findOne({
      where: {
        id
      },
      relations: ['ruta', 'propietario', 'user']
    })

    if(!rutaDesignada) {
      throw new NotFoundException('No se encontró la ruta')
    }

    return rutaDesignada;
  }

  async update(id: string, updateRutaDesignadaDto: UpdateRutaDesignadaDto) {
    const rutaDesignada = await this.findOne(id);
    Object.assign(rutaDesignada, updateRutaDesignadaDto)
    const rutaUpdate = await this.rutaDesignadaRepository.save(rutaDesignada);

    return {
      message: "Ruta designada actualizada",
      data: rutaUpdate
    }
  }

  async changeEstadoRuta (id: string, estado: EstadoRuta) {
    const rutaDesignada = await this.findOne(id);
    rutaDesignada.estado = estado
    const desEdit = await this.rutaDesignadaRepository.save(rutaDesignada);
    return {
      message: "Estado cambiado a: ", estado,
      data: desEdit
    }
  }

  async remove(id: string) {
    const rutaDesignada = await this.findOne(id);
    await this.rutaDesignadaRepository.remove(rutaDesignada)

    return {
      message: "Ruta designada eliminada"
    }
  }
}
