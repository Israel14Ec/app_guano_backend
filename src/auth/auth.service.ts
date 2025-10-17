import {
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { InjectRepository } from '@nestjs/typeorm';
import * as bcrypt from 'bcrypt';
import { User } from 'src/users/entities/user.entity';
import { Repository } from 'typeorm';
import { LoginAuthDto } from './dto/login-auth.dto';

@Injectable()
export class AuthService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
    private readonly jwtService: JwtService,
  ) {}

  async login(createAuthDto: LoginAuthDto) {
    //Buscar usuario x email
    const user = await this.userRepository.findOneBy({
      email: createAuthDto.email,
    });

    if (!user) {
      throw new NotFoundException('Usuario no encontrado');
    }

    //Validar contraseña
    const isValidPassord = await bcrypt.compare(
      createAuthDto.password,
      user.password,
    );

    if (!isValidPassord) {
      throw new UnauthorizedException('Contraseña incorrecta');
    }

    //Generar el JWT
    const payload = { id: user.id };
    const token = await this.jwtService.signAsync(payload);
    return { token };
  }

  async getByToken(token: string) {
    try {
      const { id } = await this.jwtService.verifyAsync(token, {
        secret: process.env.JWT_SECRET,
      });

      const user = await this.userRepository.findOneBy({ id });

      if (!user) {
        throw new NotFoundException('Usuario no encontrado');
      }
      return user;
      
    } catch (error) {
      throw new UnauthorizedException('Token no válido');
    }
  }
}
