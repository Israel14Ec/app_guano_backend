import { IsEnum, IsNotEmpty, IsNumberString, IsOptional, IsUUID } from "class-validator";
import { EstadoRuta } from "../entities/ruta_designada.entity";

export class FindAllRutaDesignadaDto {

    @IsNotEmpty({ message: "'Ingrese el id de usuario'"})
    @IsUUID("4", {message: "Id de usuario no válido"})
    id_user: string;
   
    @IsNotEmpty({ message: "'Ingrese el id de la ruta'"})
    @IsUUID("4", {message: "Id de ruta no válido"})
    id_ruta: string;

    @IsNotEmpty({ message: "'Ingrese el la fecha'"})
    fecha: string;

    @IsOptional()
    @IsEnum(EstadoRuta, {message: `Valor de estado no válido ${EstadoRuta.COMPLETO} | ${EstadoRuta.PENDIENTE}`})
    estado?: string;

    @IsOptional()
    @IsNumberString({}, {message: "Ingrese un número válido para la página"})
    page?:string;

    @IsOptional()
    @IsNumberString({}, {message: "Ingrese un número válido para el límite"})
    limit?:string;
}