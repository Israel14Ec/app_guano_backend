import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';

@Injectable()
export class UsersService {

  //Inyección de dependencias en el constructor
  constructor(
    @InjectRepository(User)
    private readonly userRepository : Repository<User>,
  ){}

  async create(createUserDto: CreateUserDto) {
    const { email } = createUserDto;
    
    //Validar email único
    const emailExist = await this.userRepository.exists({
      where: {email}
    })

    if(emailExist) {
      throw new BadRequestException(`El email ${email} ya está registrado`);
    }
    

    //Hashear el password
    const passwordHash = await bcrypt.hash(
      createUserDto.password,
      +process.env.SALT!
    )

    const user = await this.userRepository.save({
      ...createUserDto,
      password: passwordHash
    });
    
    return {
      message: "Usuario creado correctamente",
      data: user
    }
  }

  findAll() {
    return this.userRepository.find();
  }

  async findOne(id: string) {
    const user = await this.userRepository.findOneBy({id});

    if(!user) {
      throw new BadRequestException(`No se encontró al usuario`);
    }

    return user;
  }

  async update(id: string, updateUserDto: UpdateUserDto) {
    const user = await this.findOne(id);

    Object.assign(user, updateUserDto);
    const updateUser = await this.userRepository.save(user);
    
    return {
      message: "Usuario actualizado correctamente",
      data: updateUser
    }
  }

  async remove(id: string) {
    const user = await this.findOne(id);
    await this.userRepository.remove(user);

    return {
      message: "Usuario eliminado correctamente"
    }
  }
}
