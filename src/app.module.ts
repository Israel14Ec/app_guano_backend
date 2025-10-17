import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { TypeOrmModule } from "@nestjs/typeorm";
import { UsersModule } from './users/users.module';
import { RutaModule } from './ruta/ruta.module';
import { PropietariosModule } from './propietarios/propietarios.module';
import { AuthModule } from './auth/auth.module';
import { RutaDesignadaModule } from './ruta_designada/ruta_designada.module';
import { LecturasModule } from './lecturas/lecturas.module';
import { LecturaDetalleModule } from './lectura_detalle/lectura_detalle.module';

@Module({
  imports: [
    //Agregar las .env
    ConfigModule.forRoot({
      isGlobal: true
    }),

    //Conectar a la base de datos
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
      port: +(process.env.DB_PORT || 5432),
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASS,
      database: process.env.DB_NAME,
      entities: [__dirname + "/**/*.entity{.ts,.js}"],
      synchronize: true
    }),

    //Emitir JWT
    JwtModule.register({
      global: true,
      secret: process.env.JWT_SECRET,
      signOptions: {expiresIn: '30d'}
    }),

    UsersModule,

    RutaModule,

    PropietariosModule,

    AuthModule,

    RutaDesignadaModule,

    LecturasModule,

    LecturaDetalleModule
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
