import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Propietario } from './entities/propietario.entity';
import { PropietariosController } from './propietarios.controller';
import { PropietariosService } from './propietarios.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([Propietario])
  ],
  controllers: [PropietariosController],
  providers: [PropietariosService],
  exports: [PropietariosService]
})
export class PropietariosModule {}
