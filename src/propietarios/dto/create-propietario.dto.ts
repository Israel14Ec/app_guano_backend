import { IsNotEmpty, IsString, Matches, MaxLength, MinLength } from 'class-validator';

export class CreatePropietarioDto {
  @IsNotEmpty({ message: 'El nombre es obligatorio' })
  @IsString({ message: 'El nombre debe ser un texto' })
  @MaxLength(250, {
    message: 'El propietario debe contener máximo 250 caracteres',
  })
  propietario: string;

  @IsNotEmpty({ message: 'Ingrese el número de identificación' })
  @IsString({ message: 'El numero_identificacion debe ser un texto' })
  @Matches(/^\d{10}$/, {
    message: 'Ingrese un número de identificación válido',
  })
  numero_identificacion: string;

  @IsNotEmpty({ message: 'Ingrese la clave catastral' })
  @IsString({ message: 'Clace catastral no válida' })
  @MaxLength(23, {
    message: 'La clave catastral debe contener máximo 20 caracteres',
  })
  clave_catastral: string;

  @IsNotEmpty({ message: 'Ingrese la dirección' })
  @IsString({ message: 'La dirección debe ser un texto' })
  @MaxLength(500, {
    message: 'La dirección debe contener máximo 500 caracteres',
  })
  direccion: string;

  @IsNotEmpty({ message: 'Ingrese el número de medidor' })
  @IsString({ message: 'Ingrese el número de medidor como string' })
  @MaxLength(10, { message: 'Número de medidor debe ser de 10 caracteres' })
  numero_medidor: string;
}
