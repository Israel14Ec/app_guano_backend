import { IsNotEmpty, IsString, MaxLength } from "class-validator";

export class CreateRutaDto {

    @IsNotEmpty({message: "Ingrese el sector"})
    @IsString({message: "El sector debe ser una cadena de texto"})
    @MaxLength(250, {message: "El sector debe tener máximo 250 caracteres"})
    sector: string;

    @IsNotEmpty({message: "Ingrese el nombre de la ruta"})
    @IsString({message: "El nombre de la ruta debe ser una cadena de texto"})
    @MaxLength(250, {message: "El nombre de la ruta debe tener máximo 250 caracteres"})
    nombre: string;
}
