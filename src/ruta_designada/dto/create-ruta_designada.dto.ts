import { IsDecimal, IsNotEmpty, IsNumberString, IsString, IsUUID, MaxLength } from "class-validator";

export class CreateRutaDesignadaDto {

    @IsNotEmpty({message: "Ingrese la ordén de la ruta"})
    @IsNumberString({}, {message: "La ordén debe ser un número entero"})
    orden: number;

    @IsNotEmpty({message: "Ingrese la cuenta"})
    @IsString({message: "La cuenta debe ser una cadena de texto"})
    @MaxLength(250, {message: "La cuenta no debe exceder los 250 caracteres"})
    cuenta: string;

    @IsNotEmpty({message: "Ingrese la fecha"})
    @IsString({message: "Ingrese la fecha como string"})
    fecha: string;

    @IsNotEmpty({message: "Ingrese la cuenta"})
    @IsDecimal({}, {message: "La lectura debe ser un número"})
    lectura: string;

    @IsUUID("4", {message: "Ingrese un UUID válido de usuario"})
    id_user: string;

    @IsUUID("4", {message: "Ingrese un UUID válido de ruta"})
    id_ruta: string;

    @IsUUID("4", {message: "Ingrese un UUID válido de propietario"})
    id_propietario: string;
    
}
