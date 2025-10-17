import { IsNotEmpty, IsNumberString, IsOptional } from "class-validator";

export class FindAllRutaDesignadaDto {

    @IsNotEmpty({ message: "'Ingrese el id de usuario'"})
    id_user: string;

    @IsOptional()
    @IsNumberString({}, {message: "Ingrese un número válido para la página"})
    page?:string;

    @IsOptional()
    @IsNumberString({}, {message: "Ingrese un número válido para el límite"})
    limit?:string;
}