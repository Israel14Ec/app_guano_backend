import { IsNotEmpty, IsNumber } from "class-validator";

export class SimpleCreateLecturaDetalleDto {

    @IsNotEmpty({message: "Ingrese el id de ruta"})
    idRuta: string

    @IsNotEmpty({message: "Ingrese el id de ruta designada"})
    idRutaDesignada: string
  
    @IsNotEmpty({message: "Ingrese el id de la lectura actual"})
    @IsNumber({}, {message: "Ingrese la lectura actual"})
    lecturaActual: string

    @IsNotEmpty({message: "Ingrese la observación del detalle"})
    observacion: string

        @IsNotEmpty({message: "Ingrese la fecha de lectura"})
    fecha_lectura: string;

}