import { IsNotEmpty, IsNumber, IsString, MaxLength } from "class-validator";
import { CreateLecturaDto } from "src/lecturas/dto/create-lectura.dto";

export class CreateLecturaDetalleDto extends CreateLecturaDto {

    @IsNotEmpty({message: "Ingrese la observación"})
    @IsString({message: "La observación debe ser un string"})
    @MaxLength(512, {message: "La observación es máximo de 512 caracteres"})
    observacion: string;

    @IsNotEmpty({message: "Ingrese la dirección"})
    @IsString({message: "La dirección debe ser un string"})
    @MaxLength(512, {message: "La dirección es máximo de 512 caracteres"})
    direccion: string;

    @IsNotEmpty({message: "Ingrese la clave catastral"})
    @IsNumber({}, {message: "La clave catastral debe ser un string"})
    ruta: number;

    @IsNotEmpty({message: "Ingrese el rando de consumo"})
    @IsNumber({}, {message: "El rango de consumo debe ser un string"})
    rango_consumo: number;

    @IsNotEmpty({message: "Ingrese la fecha de lectura"})
    fecha_lectura: string;
}
