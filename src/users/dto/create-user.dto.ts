import { IsEmail, IsNotEmpty, IsString, MaxLength, MinLength } from "class-validator";

export class CreateUserDto {

    @IsNotEmpty({message: "Ingrese el nombre del usuario"})
    @IsString({message: "Envíe el nombre como string"})
    @MaxLength(250, {message: "El nombre no puede tener más de 250 caracteres"})
    name: string;

    @IsNotEmpty({message: "Ingrese el apellido del usuario"})
    @IsString({message: "Envíe el apellido como string"})
    @MaxLength(250, {message: "El apellido no puede tener más de 250 caracteres"})
    last_name: string;

    @IsNotEmpty({message: "Ingrese el email del usuario"})
    @IsEmail({},{message: "Envíe un email válido"})
    email: string;

    @IsNotEmpty({message: "Ingrese el password"})
    @IsString({message: "Envíe el password como string"})
    @MaxLength(250, {message: "El password no puede tener más de 250 caracteres"})
    @MinLength(8, {message: "El password debe tener al menos 8 caracteres"})
    password: string;
}
