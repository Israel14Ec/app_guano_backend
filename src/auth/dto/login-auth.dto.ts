import { IsEmail, IsNotEmpty } from "class-validator";

export class LoginAuthDto {

    @IsNotEmpty({message: "Ingrese el email"})
    @IsEmail({}, {message: "El email no es válido"})
    email: string;

    @IsNotEmpty({message: "Ingrese la contraseña"})
    password: string;
}
