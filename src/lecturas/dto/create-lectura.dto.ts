import { IsNotEmpty, IsNumber, IsString, IsUUID, MaxLength } from 'class-validator';

export class CreateLecturaDto {
  @IsNotEmpty({ message: 'Ingrese la lectura inicial' })
  @IsNumber({}, { message: 'Ingrese un número válido para la lectura inicial' })
  lectura_inicial: number;

  @IsNotEmpty({ message: 'Ingrese la lectura actual' })
  @IsNumber({}, { message: 'Ingrese un número válido para la lectura actual' })
  lectura_actual: number;

  @IsNotEmpty({ message: 'Ingrese el orden de lectura' })
  @IsNumber({}, { message: 'Ingrese un número válido para el orden de lectura' })
  orden_lectura: number;

  @IsNotEmpty({ message: 'Ingrese el número de cuenta' })
  @IsString({ message: 'El número de cuenta debe ser un texto' })
  @MaxLength(20, { message: 'El número de cuenta no debe superar los 20 caracteres' })
  numero_cuenta: string;

  @IsNotEmpty({ message: 'Ingrese la clave catastral' })
  @IsString({ message: 'La clave catastral debe ser un texto' })
  @MaxLength(16, { message: 'La clave catastral no debe superar los 16 caracteres' })
  clave_catastral: string;

  @IsNotEmpty({ message: 'Ingrese el nombre del propietario' })
  @IsString({ message: 'El nombre del propietario debe ser un texto' })
  @MaxLength(250, { message: 'El nombre del propietario no debe superar los 250 caracteres' })
  propietario: string;

  @IsNotEmpty({ message: 'Ingrese la identificación del propietario' })
  @IsString({ message: 'La identificación debe ser un texto' })
  @MaxLength(10, { message: 'La identificación no debe superar los 10 caracteres' })
  identificacion: string;

  @IsNotEmpty({ message: 'Ingrese el número de medidor' })
  @IsString({ message: 'El número de medidor debe ser un texto' })
  @MaxLength(10, { message: 'El número de medidor no debe superar los 10 caracteres' })
  numero_medidor: string;

  @IsNotEmpty({message: "Ingrese el id de la ruta designada"})
  @IsUUID("4", {message: "Ingrese el uuid de la ruta"})
  id_ruta_designada: string

}
