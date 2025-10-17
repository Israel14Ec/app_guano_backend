import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PropietariosModule } from 'src/propietarios/propietarios.module';
import { RutaModule } from 'src/ruta/ruta.module';
import { UsersModule } from 'src/users/users.module';
import { RutaDesignada } from './entities/ruta_designada.entity';
import { RutaDesignadaController } from './ruta_designada.controller';
import { RutaDesignadaService } from './ruta_designada.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([RutaDesignada]),
    UsersModule,
    RutaModule,
    PropietariosModule
  ],
  controllers: [RutaDesignadaController],
  providers: [RutaDesignadaService],
  exports: [RutaDesignadaService]
})
export class RutaDesignadaModule {}
